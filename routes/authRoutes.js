const express = require('express');
const router = express.Router();

const { isLoggedIn } = require('../middlewares/authenticate');

router.use(express.urlencoded({ extended: true }));

const {authController}= require('../controllers');


router.get('/signup', authController.showSignup);
router.post('/signup', authController.postUser);

router.get('/', isLoggedIn, (req, res) => {
    console.log(req.user);
    res.render('welcome', { user: req.user.username });
});

router.get('/forgotPassword', (req, res) => {
    res.render('forgotPassword', { error: null });
});

router.get('/login', authController.showLogin);
router.post('/login', authController.postlogin);

router.post('/forgotPassword', authController.forgotPassword);

router.post('/verifyOtp', authController.verifyOtp);

router.post('/resetPassword', authController.resetPassword);

router.get('/logout', (req, res) => {

    req.session.destroy(err => {
        if (err) {
            console.log(err);
            return res.redirect('/dashboard');
        }

        res.clearCookie('connect.sid'); 
        res.redirect('/login');
    });

});

module.exports = router;
