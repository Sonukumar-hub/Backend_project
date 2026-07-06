const express = require('express');
const router = express.Router();

const auth = require('../controller/middleware/auth.js');


const {signupController,loginController} = require('../controller/authentication.js')

router.post('/signup',signupController);

router.get('/signup',(req,res)=>{
    res.render('signup',{
        message:""
    });
});


router.get('/login',(req,res)=>{
    res.render('login',{
        message:""
    });
});


router.get('/home', auth, (req,res)=>{
    res.render('home');
});


router.post('/login',loginController);


module.exports = router;