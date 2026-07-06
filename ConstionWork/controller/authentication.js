const mongoose = require('mongoose')
const User = require('../schema/user')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
require('dotenv').config()

const signupController = async(req,res)=>{
    try{
        const {name,email,phone,password} = req.body;

        const user = await User.findOne({email});

        if(user){
            return res.json({
                message:`You are already having an account`,
            })
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = await User.create({
            name,
            email,
            phone,
            password:hashedPassword
        })

        const token = jwt.sign(
            {id:newUser._id,email:newUser.email},
            process.env.JWT_TOKEN,
            {expiresIn:"3d"}
        )
        return res.redirect("/api/login");
    }
    catch(err){
        res.status(500).json({
            message:"Something went wrong",
            error:err.message
        });
    }
}


const loginController = async(req,res)=>{
    try{
        const {email,password} = req.body;

        const user = await User.findOne({email});

        if(!user){
            return res.render('login',{
                message:'User not found'
            });
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.render('login',{
                message:'Invalid password'
            });
        }


        const token = jwt.sign(
            {
                id:user._id,
                email:user.email
            },
            process.env.JWT_TOKEN,
            {
                expiresIn:'3d'
            }
        );


        res.cookie('token', token, {
            httpOnly:true,
            maxAge:3 * 24 * 60 * 60 * 1000
        });


        return res.redirect('/api/home');

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
}

module.exports = {signupController,loginController};