const User = require('../models/userModel');
const Booking = require('../models/bookingModel');

exports.getUserDashboard = async (req, res) => {
    try {
        res.render('user/dashboard');
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};

exports.getLaundry = async (req, res) => {
    try {
        res.render('user/laundry', { error: null });
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};
exports.postlaundry = async (req, res) => {
    try {
        const { name, number, address } = req.body;
        const userId = req.params.id;
        if (!name || !number || !address) {
            return res.render('user/laundry', { error: "Fill all Required Information" });
        }

        const already = await Booking.findOne({ id:userId ,name: name, number:number });

        if (already) {
            return res.render('user/laundry', { error: "User Already Scheduled" });
        }

        await Booking.create({
            name,
            number,
            address,
            service:"laundry"
        });
        res.render('user/laundry', { success: "Thanks for scheduling pick up. A Laundry Expert will call you shortly." });
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
}
exports.getdryClean = async (req, res) => {
    try {
        res.render('user/dryclean');
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};

exports.getshoeClean = async (req, res) => {
    try {
        res.render('user/shoeclean');
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};

exports.getleatherClean = async (req, res) => {
    try {
        res.render('user/leatherclean');
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};
exports.getcurtainClean = async (req, res) => {
    try {
        res.render('user/curtainclean');
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};
