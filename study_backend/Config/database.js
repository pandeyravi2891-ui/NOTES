const mongoose = require("mongoose");
require("dotenv").config();

exports.connect = async () => {
    try {
        if (!process.env.MONGO_URL) {
            console.warn("MONGO_URL not defined. Skipping database connection.");
            return;
        }
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database Connected Successfully.");
    } catch (err) {
        console.error("Database Connection Failed (Server continuing):", err.message);
        // Do not process.exit(1) so AI bot continues working even without DB
    }
};
