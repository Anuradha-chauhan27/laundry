
exports.isLoggedIn = (req, res, next) => {
    if(req.session.user){
        next();
    } else {
        res.redirect('/login');
    }
}

exports.isAdmin = (req, res, next) => {
    if(req.session.user && req.session.user.role === "admin"){
        next();
    } else {
        res.send("Access Denied");
    }
}