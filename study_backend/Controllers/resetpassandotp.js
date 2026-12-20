const crypto = require("crypto");
const User = require("../Models/user");
const bcrypt = require("bcrypt");
const redis = require("../Config/redis");
const emailQueue = require("../queues/emailQueue");

const forgototp = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email required."
            })
        }

        const personalisedemail = email.toLowerCase().trim();

        const is_found = await User.findOne({ email: personalisedemail });

        if (!is_found) {
            return res.status(400).json({
                success: false,
                message: "User not found."
            })
        }

        const otp = crypto.randomInt(100000, 1000000).toString();

        const hashedOtp = crypto
            .createHmac("sha256", process.env.OTP_SECRET)
            .update(otp)
            .digest("hex");

        // Save OTP in Redis for 5 minutes
        await redis.set(
            `reset_otp:${personalisedemail}`,
            hashedOtp,
            "EX",
            300
        );

        await emailQueue.add(
            "send-otp",
            {
                type: "forgot-password",
                email: personalisedemail,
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

        return res.status(200).json({
            success: true,
            message: `User Found Successfully .Reset OTP sent successfully on your ${personalisedemail}`
        })


    } catch (err) {
        {
            return res.status(500).json({
                success: false,
                message: err.message,
            })
        }
    }
}

const resetpassword = async (req, res) => {
    try {

        const { email, password, confirmPassword } = req.body;

        if (!email || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            })
        }

        const personalisedemail = email.toLowerCase().trim();

        const record = await User.findOne({ email: personalisedemail });

        if (!record) {
            return res.status(400).json({
                success: false,
                message: "User not found."
            })
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters."
            });
        } else if (!/[A-Z]/.test(password)) {
            return res.status(400).json({
                success: false,
                message: "At least one uppercase letter required."
            });
        } else if (!/[a-z]/.test(password)) {
            return res.status(400).json({
                success: false,
                message: "At least one lowercase letter required."
            });
        } else if (!/[0-9]/.test(password)) {
            return res.status(400).json({
                success: false,
                message: "At least one number required."
            });
        } else if (!/[!@#$%^&*]/.test(password)) {
            return res.status(400).json({
                success: false,
                message: "At least one special character required."
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Password and Confirmpassword do not match."
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        await User.findOneAndUpdate({email : personalisedemail} , {password : hashedpassword},{new : true});

        return res.status(200).json({
            success : true,
            message : "Password update successfuly."
        })



    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

module.exports = { forgototp, resetpassword };