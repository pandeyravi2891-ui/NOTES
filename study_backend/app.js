const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.set("trust proxy", 1);

const cookieParser = require("cookie-parser");

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "DELETE", "PUT", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use((req, res, next) => {
    res.setHeader(
        "Cross-Origin-Opener-Policy",
        "same-origin-allow-popups"
    );
    next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
const chatRoute = require("./Routes/route");
app.use("/study/notes", chatRoute);

// Root route
app.get("/", (req, res) => {
    res.send("CAMPUSNOTES BACKEND IS RUNNING");
});

// Health Check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CampusNotes Backend is Healthy"
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error("Unhandled Error:", err);
    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

module.exports = app;