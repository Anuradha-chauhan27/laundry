const express = require('express');
const router = express.Router();

const { isLoggedIn } = require('../middlewares/authenticate');

router.use(express.urlencoded({ extended: true }));

const loginController = require('../controllers/authController');
const signupController = require('../controllers/authController');

router.get('/signup', signupController.showSignup);
router.post('/signup', signupController.postUser);

router.get('/', isLoggedIn, (req, res) => {
    console.log(req.user);
    res.render('welcome', { user: req.user.username });
});

router.get('/login', loginController.showLogin);
router.post('/login', loginController.postlogin);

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
