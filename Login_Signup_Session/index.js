const express = require('express');
const app = express();
const session = require('express-session');
const bcrypt = require('bcrypt');

const mongoose = require('mongoose');
require('dotenv').config();

const db = require('./database/db');
db();

const PORT = process.env.PORT || 5000;
const User = require('./models/userSchema');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    session({
        secret: 'mysecretkey',
        resave: false,
        saveUninitialized: false
    })
);

app.set('view engine', 'ejs');

app.get('/signup', (req, res) => {
    res.render('signup');
});

app.post('/signup',async(req,res)=>{
    

    const {name,email,password} = req.body;

    const user = await User.findOne({email});

    if(user){
        return res.send(`<h3>${user.name} already present</h3>`)
    }
    const hashedPassword = await bcrypt.hash(password,10);

    await User.create({
        name,
        email,
        password:hashedPassword,
    })
    console.log({name,email,hashedPassword});

    res.redirect('/login');
})

app.get('/login', (req, res) => {
    res.render('login');
});

app.post('/login',async(req,res)=>{
    const { email } = req.body;
    const user = await User.findOne({ email });

    if(!user){
        alert(`${user} not signUp`)
        return res.redirect('/signup');
    }
    req.session.userId = user._id;
    req.session.userName = user.name;
    res.redirect('/dashboard')
})

app.get('/dashboard', (req, res) => {
    if (!req.session.userId) {
        return res.redirect('/login');
    }

    res.render('dashboard', {
        name: req.session.userName
    });
});


app.get('/', (req, res) => {
    res.send('<h1>Hello Sonu</h1>');
});

app.listen(PORT, () => {
    console.log(`Server listening at port ${PORT}`);
});



