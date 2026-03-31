const express = require('express');
const router = express.Router();

router.use(express.urlencoded({extended:true}));

const { isLoggedIn } = require('../middlewares/authenticate');
const userController = require('../controllers/userController');

router.get('/dashboard', isLoggedIn, userController.getUserDashboard);

router.get('/laundry', isLoggedIn, userController.getLaundry);

router.post('/laundry',isLoggedIn,userController.postlaundry);

router.get('/dryclean', isLoggedIn, userController.getdryClean);

router.get('/shoeclean', isLoggedIn, userController.getshoeClean);

router.get('/leatherclean', isLoggedIn, userController.getleatherClean);

router.get('/curtainclean', isLoggedIn, userController.getcurtainClean);


module.exports = router;