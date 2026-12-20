const jwt = require("jsonwebtoken");
const User = require("../Models/user");

const JWT_SECRET = process.env.JWT_SECRET || "expense_tracker_jwt_secret_key_2026";

exports.auth = async (req, res, next) => {
    try {
        const token = req.cookies?.token ||
                      req.headers?.authorization?.replace("Bearer ", "") ||
                      req.body?.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        const decoded = jwt.verify(token, JWT_SECRET);

        // Fetch user from database
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found."
            });
        }

        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
};