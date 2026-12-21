
require("dotenv").config();

const app = require("./app");
const { connect } = require("./Config/database");
const redis = require("./Config/redis");

// Start Email Worker
require("./workers/emailWorker");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connect();
        console.log("MongoDB Connected Successfully");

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
