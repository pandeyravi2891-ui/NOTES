const { Queue } = require("bullmq");
const redis = require("../Config/redis");

const emailQueue = new Queue("email-queue", {
    connection: redis
});

module.exports = emailQueue;