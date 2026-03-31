const express = require('express');
const router = express.Router();

router.use(express.urlencoded({extended:true}));

const { isLoggedIn, isAdmin } = require('../middlewares/authenticate');
const adminController = require('../controllers/adminController');

router.get('/dashboard', isLoggedIn, isAdmin, adminController.getAdminDashboard);

module.exports = router;
