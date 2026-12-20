
const mongoose = require("mongoose");
require("dotenv").config();

exports.connect = async () => {
    if (!process.env.MONGO_URL) {
        throw new Error("MONGO_URL is not defined");
    }

    await mongoose.connect(process.env.MONGO_URL);

    console.log("MongoDB Connected Successfully");
};
