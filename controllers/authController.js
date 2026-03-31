const User = require('../models/userModel');
const sendEmail = require('../utils/sendEmail');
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

        const valid = await User.findOne({
            email: req.body.mail,
            password: req.body.pwd
        });

        if (valid) {
            await sendEmail(
                valid.email,
                "Login Alert 🔐",
                `
                <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
                <div style="max-width:500px; margin:auto; background:white; padding:20px; border-radius:10px; box-shadow:0 0 10px rgba(0,0,0,0.1);">
                <h2 style="color:#4CAF50; text-align:center;">Login Successful ✅</h2>
            
                <p>Hello <b>${valid.name}</b>,</p>
            
                <p>You have successfully logged into your account.</p>
                
                <div style="background:#f1f1f1; padding:10px; border-radius:5px; margin:15px 0;">
                <p><b>Email:</b> ${valid.email}</p>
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
            req.session.user = {
                id: valid._id,
                username: valid.name,
                mail: valid.email,
                role: valid.role
            };

            if (valid.role === "admin") {
                return res.redirect('/admin/dashboard');
            } else {
                return res.redirect('/user/dashboard');
            }

        } else {
            res.render('login', { error: "Check UserName And Password" });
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

        const already = await User.findOne({ email: mail });

        if (already) {
            return res.render('signup', { error: "User Already Signup" });
        }

        const newUser = new User({
            name: name,
            email: mail,
            password: pwd,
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

        res.redirect('login');

    } catch (error) {

        console.error(error);
        res.status(500).send("Server Error");

    }
};