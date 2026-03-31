const User = require('../models/userModel');

exports.getAdminDashboard = async (req, res)=>{
     if (!req.session.user || req.session.user.role !== 'admin') {
        return res.redirect('/login');
    }
    try{
         res.render('admin/dashboard');
    } catch(error){
        console.error(error);
        res.status(500).send("Server Error");
    }
}