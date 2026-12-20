
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const { OAuth2Client } = require("google-auth-library");

const User = require("../Models/user");
const redis = require("../Config/redis");
const emailQueue = require("../queues/emailQueue");

// Google OAuth Client
const googleClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
);

// Environment validation
const getJWTSecret = () => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured.");
    }

    return process.env.JWT_SECRET;
};

const getOTPSecret = () => {
    if (!process.env.OTP_SECRET) {
        throw new Error("OTP_SECRET is not configured.");
    }

    return process.env.OTP_SECRET;
};

// Common cookie function
const setAuthCookie = (res, token) => {
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite:
            process.env.NODE_ENV === "production"
                ? "none"
                : "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: "/"
    });
};

// Common JWT function
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        getJWTSecret(),
        {
            expiresIn: "7d"
        }
    );
};

// Password validation
const validatePassword = (password) => {

    if (password.length < 8) {
        return "Password must be at least 8 characters.";
    }

    if (!/[A-Z]/.test(password)) {
        return "At least one uppercase letter required.";
    }

    if (!/[a-z]/.test(password)) {
        return "At least one lowercase letter required.";
    }

    if (!/[0-9]/.test(password)) {
        return "At least one number required.";
    }

    if (!/[!@#$%^&*]/.test(password)) {
        return "At least one special character required.";
    }

    return null;
};


// =====================================
// SIGNUP
// =====================================

const signup = async (req, res) => {


    try {

        const {
            firstName,
            lastName,
            email,
            password,
            branch,
            semester
        } = req.body;

        // Required fields
        if (
            !firstName ||
            !lastName ||
            !email ||
            !password ||
            !branch ||
            !semester
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // Normalize data
        const cleanEmail = email.toLowerCase().trim();

        const cleanFirstName = firstName.trim();
        const cleanLastName = lastName.trim();

        if (!cleanFirstName || !cleanLastName) {
            return res.status(400).json({
                success: false,
                message: "Name fields cannot be empty."
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email address."
            });
        }

        // Check OTP block
        const blockKey = `otp_blocked:${cleanEmail}`;

        const isBlocked = await redis.get(blockKey);

        if (isBlocked) {

            const remaining = await redis.ttl(blockKey);

            return res.status(429).json({
                success: false,
                message: `Account temporarily blocked. Try after ${Math.ceil(remaining / 60)} minutes.`
            });
        }

        // Check existing user
        const existingUser = await User.findOne({ email : cleanEmail });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered."
            });
        }

        // Password validation
        const passwordError = validatePassword(password);

        if (passwordError) {
            return res.status(400).json({
                success: false,
                message: passwordError
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Generate OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // Hash OTP
        const hashedOtp = crypto
            .createHmac("sha256", getOTPSecret())
            .update(otp)
            .digest("hex");

        const otpKey = `signup_otp:${cleanEmail}`;
        const signupKey = `signup:${cleanEmail}`;

        // Store OTP in Redis (5 minutes)
        await redis.set(
            otpKey,
            hashedOtp,
            "EX",
            300
        );

        try {

            // Store signup details in Redis
            await redis.set(
                signupKey,
                JSON.stringify({
                    firstName: cleanFirstName,
                    lastName: cleanLastName,
                    email: cleanEmail,
                    password: hashedPassword,
                    branch,
                    semester
                }),
                "EX",
                300
            );

            // Add email job to BullMQ
            await emailQueue.add(
                "send-otp",
                {
                    type: "signup",
                    email: cleanEmail,
                    otp
                },
                {
                    attempts: 3,
                    backoff: {
                        type: "exponential",
                        delay: 5000
                    },
                    removeOnComplete: true,
                    removeOnFail: {
                        age: 3600,
                        count: 100
                    }
                }
            );

        } catch (queueError) {

            // Cleanup if queue operation fails
            await redis.del(otpKey, signupKey);

            throw queueError;
        }

        return res.status(200).json({
            success: true,
            message: "OTP request accepted. Please check your email."
        });

    } catch (err) {

        console.error("SIGNUP ERROR:", err.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
};


// =====================================
// LOGIN
// =====================================

const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Find user
        const record = await User.findOne({
            email: normalizedEmail
        });

        if (!record) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        if (record.status === "Blocked") {
            return res.status(400).json({
                success: false,
                message: "Blocked By Admin."
            })
        }

        // Google-only account
        if (!record.password) {
            return res.status(400).json({
                success: false,
                message: "Please login using Google."
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            record.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Generate JWT
        const token = generateToken(record);

        // Set cookie
        setAuthCookie(res, token);

        return res.status(200).json({
            success: true,
            message: "Login successfully.",
            user: {
                _id: record._id,
                firstName: record.firstName,
                lastName: record.lastName,
                email: record.email,
                role: record.role,
                branch: record.branch,
                semester: record.semester,
                profileImage : record.profileImage,
                profileImagePath : record.profileImagePath

            }
        });

    } catch (err) {

        console.error("LOGIN ERROR:", err.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
};


// =====================================
// GOOGLE LOGIN
// =====================================

const googleLogin = async (req, res) => {

    try {

        const { credential } = req.body;

        if (!credential) {
            return res.status(400).json({
                success: false,
                message: "Google credential is required."
            });
        }

        if (!process.env.GOOGLE_CLIENT_ID) {
            throw new Error("GOOGLE_CLIENT_ID is not configured.");
        }

        // Verify Google ID Token
        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();

        if (!payload) {
            return res.status(401).json({
                success: false,
                message: "Invalid Google credential."
            });
        }

        const {
            sub: googleId,
            email,
            email_verified,
            given_name,
            family_name
        } = payload;

        if (!email || email_verified !== true) {
            return res.status(401).json({
                success: false,
                message: "Google email is not verified."
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Find existing user
        let user = await User.findOne({
            email: normalizedEmail
        });

        if (user) {

            if (user.status === "Blocked") {
                return res.status(403).json({
                    success: false,
                    message: "Your account has been blocked by Admin."
                });
            }

            // Google account linking
            if (
                user.googleId &&
                user.googleId !== googleId
            ) {
                return res.status(409).json({
                    success: false,
                    message: "This email is linked to another Google account."
                });
            }

            if (!user.googleId) {
                user.googleId = googleId;
                await user.save();
            }

        } else {

            // Create new Google user
            user = await User.create({
                firstName: given_name || "User",
                lastName: family_name || "",
                email: normalizedEmail,
                googleId,
                role: "Student"
            });
        }

        // Generate JWT
        const token = generateToken(user);

        // Set HTTP-only cookie
        setAuthCookie(res, token);
        return res.status(200).json({
            success: true,
            message: "Google login successfully.",
            user: {
                _id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
                branch: user.branch,
                semester: user.semester,
                status: user.status
            }
        });
    } catch (err) {

        console.error("GOOGLE LOGIN ERROR:", err.message);

        return res.status(401).json({
            success: false,
            message: "Google authentication failed."
        });
    }
};

const logout = async (req, res) => {
    try {

        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "none",
            path: "/"
        });

        return res.status(200).json({
            success: true,
            message: "Logout successfully."
        });

    } catch (error) {

        console.error("LOGOUT ERROR:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong."
        });
    }
};


// =====================================
// EXPORTS
// =====================================

module.exports = {
    signup,
    signin: signup,
    login,
    googleLogin,
    logout
};
