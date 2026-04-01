const User = require('../models/userModel');
const {sendEmail} = require('../utils');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

exports.homePage = (req, res) => {
    res.render('home');
}
console.log('sendEmail', sendEmail);
// LOGIN

exports.getlogin = (req, res) => {
    res.redirect('/login');
};

exports.showLogin = (req, res) => {
    res.render('login', { error: null });
};

exports.postlogin = async (req, res) => {

    try {
        const email = req.body.mail.toLowerCase();

        const user = await User.findOne({ email });

        if (!user) {
            return res.render('login', { error: "User not found" });
        }

        const isMatch = await bcrypt.compare(req.body.pwd, user.password);

        if (!isMatch) {
            return res.render('login', { error: "Invalid Password" });
        }
             req.session.user = {
                id: user._id,
                username: user.name,
                mail: user.email,
                role: user.role
            };

            await sendEmail(
                user.email,
                "Login Alert 🔐",
                `
                <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
                <div style="max-width:500px; margin:auto; background:white; padding:20px; border-radius:10px; box-shadow:0 0 10px rgba(0,0,0,0.1);">
                <h2 style="color:#4CAF50; text-align:center;">Login Successful ✅</h2>
            
                <p>Hello <b>${user.name}</b>,</p>
            
                <p>You have successfully logged into your account.</p>
                
                <div style="background:#f1f1f1; padding:10px; border-radius:5px; margin:15px 0;">
                <p><b>Email:</b> ${user.email}</p>
                <p><b>Time:</b> ${new Date().toLocaleString()}</p>
                </div>

                <p>If this was not you, please reset your password immediately.</p>

                <a href="#" style="display:block; width:fit-content; margin:auto; background:#4CAF50; color:white; padding:10px 20px; text-decoration:none; border-radius:5px;">
                    Go to Dashboard
                </a>

                <p style="margin-top:20px; font-size:12px; color:gray; text-align:center;">
                    Laundry Pickup & Delivery App 🧺
                </p>
                </div>
                </div>
                `
            );

            if (user.role === "admin") {
                return res.redirect('/admin/dashboard');
            } else {
                return res.redirect('/user/dashboard');
            }
    } catch (error) {

        console.error(error);
        res.status(500).send("Server Error");

    }
};

exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');
};

// Signup

exports.showSignup = (req, res) => {
    res.locals.user = null;
    res.render('signup', { error: null });
};

exports.postUser = async (req, res) => {

    try {

        const { name, mail, pwd, compwd } = req.body;

        if (!name || !mail || !pwd || !compwd) {
            return res.render('signup', { error: "Fill all Required Information" });
        }

        if (pwd !== compwd) {
            return res.render('signup', { error: "Check Password" });
        }

        const email = mail.toLowerCase();

        const already = await User.findOne({ email: mail });

        if (already) {
            return res.render('signup', { error: "User Already Signup" });
        }
        const hashedPassword = await bcrypt.hash(pwd, 10)
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: "user"
        });

        await newUser.save();
      

        await sendEmail(
            mail,
            "Welcome to Laundry App 🧺",
            `
        <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
            <div style="max-width:500px; margin:auto; background:white; padding:20px; border-radius:10px; box-shadow:0 0 10px rgba(0,0,0,0.1);">
            <h2 style="color:#2196F3; text-align:center;">Welcome 🎉</h2>
            <p>Hi <b>${name}</b>,</p>
            <p>Your account has been created successfully!</p>
            <div style="background:#f1f1f1; padding:10px; border-radius:5px; margin:15px 0;">
                <p><b>Email:</b> ${mail}</p>
            </div>
            <p>Now you can schedule laundry pickups and track your orders easily.</p>
            <a href="http://localhost:3000/login" style="display:block; width:fit-content; margin:auto; background:#2196F3; color:white; padding:10px 20px; text-decoration:none; border-radius:5px;">
                Login Now
            </a>
            <p style="margin-top:20px; font-size:12px; color:gray; text-align:center;">
                Laundry Pickup & Delivery App 🧺
            </p>
            </div>
        </div>
        `
        );

        res.redirect('/login');

    } catch (error) {

        console.error(error);
        res.status(500).send("Server Error");

    }
};
exports.forgotPassword = async (req, res) => {
    try {
        const email = req.body.mail.toLowerCase();

        const user = await User.findOne({ email });

        if (!user) {
            return res.render('forgotPassword', { error: "User not found" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        const hashedOtp = crypto.createHash('sha256').update(otp).digest('hex');

        user.otp = hashedOtp;
        user.otpExpiry = Date.now() + 5 * 60 * 1000; // 5 min

        await user.save();

        await sendEmail(
            email,
            "Password Reset OTP 🔐",
            `
            <h2>Your OTP is: ${otp}</h2>
            <p>This OTP is valid for 5 minutes.</p>
            `
        );

        res.render('verifyOtp', { email , error: null });

    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};
exports.verifyOtp = async (req, res) => {
    try {
        const { mail, otp } = req.body;

        const user = await User.findOne({ email: mail.toLowerCase() });

        const hashedOtp = crypto.createHash('sha256').update(otp).digest('hex');

        if (!user || user.otp !== hashedOtp || user.otpExpiry < Date.now()) {
            return res.render('verifyOtp', { error: "Invalid or Expired OTP", email: mail });
        }

        res.render('resetPassword', { email: mail });

    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { mail, newPassword, confirmPassword } = req.body;

         if (newPassword.length < 6) {
            return res.render('resetPassword', {
                error: "Password must be at least 6 characters",
                email: mail
            });
        }

        if (newPassword !== confirmPassword) {
            return res.render('resetPassword', { error: "Passwords do not match", email: mail });
        }

        const user = await User.findOne({ email: mail.toLowerCase() });

        if (!user) {
            return res.redirect('/login');
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.otp = null;
        user.otpExpiry = null;

        await user.save();

        await sendEmail(
            mail,
            "Password Reset Successful ✅",
            `<h3>Your password has been updated successfully.</h3>`
        );

        res.redirect('/login');

    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};