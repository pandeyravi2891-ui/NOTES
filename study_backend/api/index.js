const app = require("../app");
const { connect } = require("../Config/database");
const redis = require("../Config/redis");

let startupPromise;

module.exports = async (req, res) => {
    try {
        if (!startupPromise) {
            startupPromise = (async () => {
                await connect();
                console.log("MongoDB Connected");

                await redis.ping();
                console.log("Redis Connected");
            })().catch((error) => {
                startupPromise = null;
                throw error;
            });
        }

        await startupPromise;

        return app(req, res);

    } catch (error) {
        console.error("Vercel Startup Error:", error);

        return res.status(500).json({
            success: false,
            message: "Backend startup failed"
        });
    }
};