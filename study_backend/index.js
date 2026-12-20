
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 3000;

// Database connections
const { connect } = require("./Config/database");
const supabase = require("./Config/supabase");
const redis = require("./Config/redis");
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

// Cookie Parser
app.use(cookieParser());

// Routes
const chatRoute = require("./Routes/route");
app.use("/study/notes", chatRoute);

app.get("/", (req, res) => {
    res.send(`<h1>BACKEND API IS RUNNING ON PORT ${PORT}</h1>`);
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

// Start server
const startServer = async () => {
    try {
        // MongoDB connection
        await connect();
        console.log("MongoDB Connected Successfully");

        // Redis connection test
        await redis.ping();
        console.log("Redis Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server is Running At PORT ${PORT}`);
        });

    } catch (error) {
        console.error("Server Startup Failed:", error);
        process.exit(1);
    }
};

startServer();