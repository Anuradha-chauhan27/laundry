const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASS
    }
});

const sendEmail = async (to, subject, htmlContent) => {  
    try {
        await transporter.sendMail({
            from: process.env.EMAIL,
            to: to,
            subject: subject,
            html: htmlContent 
        });
    } catch (error) {
        console.log("Email error:", error);
    }
};

module.exports = sendEmail;