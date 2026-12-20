const { Worker } = require("bullmq");
const redis = require("../Config/redis");
const { sendMail } = require("../Utils/Nodemailer");

require("dotenv").config();

const emailWorker = new Worker(
    "email-queue",
    async (job) => {

        const { type, email, otp } = job.data;

        await sendMail({
            email,
            otp,
            type
        });
    },
    {
        connection: redis.duplicate(),
        concurrency: 5
    }
);

emailWorker.on("completed", (job) => {
    console.log("Email sent:", job.id);
});

emailWorker.on("failed", (job, err) => {
    console.log("Email failed:", err.message);
    
emailWorker.on("error", (err) =>     {
    console.log("Worker error:", err.message    );
});
});