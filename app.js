require('dotenv').config()
const express = require('express');
const cors = require("cors")
const app = express();
const session = require('express-session');
const path = require('path');
const ConnectDb = require('./config/db');

ConnectDb();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: 'anu123',
    saveUninitialized: false,
    resave: false
}));

app.use((req, res, next) => {
    res.locals.user = req.session.user;
    next();
});

const homeRoute = require('./routes/homeRoutes');
app.use('/', homeRoute);

const authRoute = require('./routes/authRoutes');
app.use('/', authRoute);

const adminRoutes = require('./routes/adminRoutes');
app.use('/admin', adminRoutes);

const userRoutes = require('./routes/userRoutes');
app.use('/user',userRoutes);

app.listen(5000,()=>{
    console.log('Server 5000 Started')
})