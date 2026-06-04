const nodemailer = require("nodemailer");

const sendEmail = async (recipientEmail, subject, message) => {
    let email = process.env.EMAIL_ID;
    let appPass = process.env.APP_PASS;

    // Create transport with verified credentials
    const transport = nodemailer.createTransport({
        host: process.env.NODEMAILER_HOST,
        port: process.env.NODEMAILER_PORT,
        secure: true,
        auth: {
            user: email,
            pass: appPass,
        },
        socketTimeout: 60000,
    });

    try {
        console.log("Sending email to:", recipientEmail);
        const info = await transport.sendMail({
            from: `"Ujjwal Kumar" <${email}>`,
            to: recipientEmail,
            subject: subject,
            html: message,
        });
        console.log("Message sent: ", info.messageId);
        return true;
    } catch (error) {
        console.log("Error sending email:", error);
        return false;
    }
};

module.exports = sendEmail;