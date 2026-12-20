
const User = require("../Models/user");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const redis = require("../Config/redis");

const JWT_SECRET = process.env.JWT_SECRET;
const OTP_SECRET = process.env.OTP_SECRET;

// OTP HASH FUNCTION
const generateHash = (otp) => {
    return crypto
        .createHmac("sha256", OTP_SECRET)
        .update(String(otp))
        .digest("hex");
};

// SAFE OTP COMPARISON
const compareOTP = (storedOtp, enteredHash) => {
    if (
        typeof storedOtp !== "string" ||
        !/^[a-f0-9]{64}$/i.test(storedOtp) ||
        !/^[a-f0-9]{64}$/i.test(enteredHash)
    ) {
        return false;
    }

    return crypto.timingSafeEqual(
        Buffer.from(storedOtp, "hex"),
        Buffer.from(enteredHash, "hex")
    );
};


// ==================================
// SIGNUP OTP VERIFY
// ==================================

const otpverify = async (req, res) => {
    try {
        const { email, entered_otp } = req.body;

        if (!email || !entered_otp) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        const personalisedemail = email.toLowerCase().trim();

        const otpKey = `signup_otp:${personalisedemail}`;
        const signupKey = `signup:${personalisedemail}`;
        const attemptKey = `otp_attempts:${personalisedemail}`;
        const blockKey = `otp_blocked:${personalisedemail}`;

        // Check Block
        const isBlocked = await redis.get(blockKey);

        if (isBlocked) {
            const remaining = await redis.ttl(blockKey);

            return res.status(429).json({
                success: false,
                message: `Account temporarily blocked. Try after ${Math.ceil(remaining / 60)} minutes.`
            });
        }

        // Get Signup Data
        const signupData = await redis.get(signupKey);

        if (!signupData) {
            return res.status(400).json({
                success: false,
                message: "Signup session expired."
            });
        }

        // Get Stored OTP
        const storedOtp = await redis.get(otpKey);

        if (!storedOtp) {
            return res.status(400).json({
                success: false,
                message: "OTP expired."
            });
        }

        const enteredHash = generateHash(entered_otp);

        // Compare OTP
        if (!compareOTP(storedOtp, enteredHash)) {

            const attempts = await redis.incr(attemptKey);

            if (attempts >= 3) {

                await redis.set(blockKey, "blocked", "EX", 900);

                await redis.del(
                    otpKey,
                    signupKey,
                    attemptKey
                );

                return res.status(429).json({
                    success: false,
                    message: "3 wrong attempts. Blocked for 15 minutes."
                });
            }

            return res.status(400).json({
                success: false,
                message: `Invalid OTP. ${3 - attempts} attempts remaining.`
            });
        }

        const userData = typeof signupData === "string"
            ? JSON.parse(signupData)
            : signupData;

        // Check Existing User
        const existingUser = await User.findOne({
            email: personalisedemail
        });

        if (existingUser) {
            await redis.del(otpKey, signupKey, attemptKey);

            return res.status(409).json({
                success: false,
                message: "Email already registered."
            });
        }

        // Create User
        const newUser = await User.create({
            firstName: userData.firstName,
            lastName: userData.lastName,
            email: personalisedemail,
            password: userData.password,
            branch: userData.branch,
            semester: userData.semester
        });

        // Generate JWT
        const token = jwt.sign(
            {
                id: newUser._id,
                email: newUser.email
            },
            JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        // Set Cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        // Save Token
        await User.findByIdAndUpdate(newUser._id, { token });

        // Delete Redis Data
        await redis.del(
            otpKey,
            signupKey,
            attemptKey
        );

        return res.status(201).json({
            success: true,
            message: "User Created Successfully",
            newUser
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


// ==================================
// RESET PASSWORD OTP VERIFY
// ==================================

const resetotpverify = async (req, res) => {
    try {
        const { email, entered_otp } = req.body;

        if (!email || !entered_otp) {
            return res.status(400).json({
                success: false,
                message: "Please Enter OTP."
            });
        }

        const personalisedemail = email.toLowerCase().trim();

        const reset_otp_key = `reset_otp:${personalisedemail}`;
        const attemptKey = `reset_otp_attempts:${personalisedemail}`;
        const blockKey = `reset_blocked:${personalisedemail}`;
        const verifiedKey = `reset_verified:${personalisedemail}`;

        // Check Block
        const isBlocked = await redis.get(blockKey);

        if (isBlocked) {
            const remaining = await redis.ttl(blockKey);

            return res.status(429).json({
                success: false,
                message: `Try after ${Math.ceil(remaining / 60)} minutes.`
            });
        }

        // Get Stored OTP
        const storedOtp = await redis.get(reset_otp_key);

        if (!storedOtp) {
            return res.status(400).json({
                success: false,
                message: "OTP expired."
            });
        }

        const enteredHash = generateHash(entered_otp);

        // Compare OTP
        if (!compareOTP(storedOtp, enteredHash)) {

            const attempts = await redis.incr(attemptKey);


            if (attempts >= 3) {

                await redis.set(blockKey, "blocked", "EX", 900);

                await redis.del(
                    reset_otp_key,
                    attemptKey,
                    verifiedKey
                );

                return res.status(429).json({
                    success: false,
                    message: "3 wrong attempts. Blocked for 15 minutes."
                });
            }

            return res.status(400).json({
                success: false,
                message: `Invalid OTP. ${3 - attempts} attempts remaining.`
            });
        }

        // OTP Verified: Give Temporary Authorization
        await redis.set(
            verifiedKey,
            "verified",
            "EX",
            300
        );

        // Delete OTP and Attempts
        await redis.del(
            reset_otp_key,
            attemptKey
        );

        return res.status(200).json({
            success: true,
            message: "OTP verified successfully."
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


module.exports = {
    otpverify,
    resetotpverify
};
