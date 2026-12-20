
const nodemailer = require("nodemailer");

const USER_MAIL = process.env.USER_MAIL;
const USER_PASS = process.env.USER_PASS;

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: USER_MAIL,
        pass: USER_PASS
    }
});

const sendMail = async ({ email, otp, type }) => {

    let subject;
    let html;

    if (type === "signup") {

        subject = "Email Verification OTP";

        html = `
        <!DOCTYPE html>
        <html>
        <body style="margin:0;padding:30px;background:#f4f4f5;font-family:Arial,sans-serif;">

            <div style="max-width:500px;margin:auto;background:white;padding:30px;border-radius:12px;text-align:center;">

                <h2 style="color:#2563eb;">Welcome!</h2>

                <p style="color:#555;">
                    Thank you for signing up. Please verify your email address.
                </p>

                <h1 style="letter-spacing:8px;background:#eff6ff;padding:15px;color:#2563eb;border-radius:8px;">
                    ${otp}
                </h1>

                <p>This OTP is valid for 5 minutes.</p>

                <p style="font-size:13px;color:#888;">
                    Please do not share your OTP with anyone.
                </p>

            </div>
        </body>
        </html>
        `;

    } else if (type === "forgot-password") {

        subject = "Password Reset OTP";

        html = `
        <!DOCTYPE html>
        <html>
        <body style="margin:0;padding:30px;background:#f4f4f5;font-family:Arial,sans-serif;">

            <div style="max-width:500px;margin:auto;background:white;padding:30px;border-radius:12px;text-align:center;">

                <h2 style="color:#dc2626;">Password Reset</h2>

                <p style="color:#555;">
                    We received a request to reset your password.
                </p>

                <h1 style="letter-spacing:8px;background:#fef2f2;padding:15px;color:#dc2626;border-radius:8px;">
                    ${otp}
                </h1>

                <p>This OTP is valid for 5 minutes.</p>

                <p style="font-size:13px;color:#888;">
                    If you didn't request this, you can safely ignore this email.
                </p>

            </div>
        </body>
        </html>
        `;

    } else {
        throw new Error("Invalid email type");
    }

    return await transporter.sendMail({
        from: USER_MAIL,
        to: email,
        subject,
        html
    });
};

module.exports = { sendMail };
