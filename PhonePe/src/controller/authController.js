const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    

if (!name || !email || !phone || !password) {
  return res.status(400).json({
    message: "Please provide all required fields",
  });
}

    const userExists = await User.findOne({ $or: [{ email }, { phone }] });
    if (userExists) {
      return res.status(400).json({ message: 'User with this email or phone already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Dynamic UPI Generation (Example: amit954@phonepe)
    const sanitizedName = name.replace(/\s/g, '').toLowerCase();
    const upiId = `${sanitizedName}${Math.floor(Math.random() * 10000)}@phonepe`;

    const user = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      upiId, // New Feature
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        upiId: user.upiId,
        balance: user.balance,
        hasMpinSet: false,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } 
  
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req,res)=>{
    try{
        const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({message:['please proveide email and password']})
    }
    const user = await User.findOne({email});

    if(!user){
        return res.status(401).json({messge:"user not exist"})
    }

    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(401).json({message:'Invalid email or password'});
    }

    res.json({
        _id:user._id,
        name:user.name,
        email:user.email,
        phone:user.phone,
        upiId:user.upiId,
        balance:user.balance,
        hasMpinSet:!! user.mpin,
        token:generateToken(user._id)
    })
}catch(err){
    res.status(500).json({message:'Server error',error:err.message});
}
}



const setMpin = async (req,res)=>{
    const {mpin} = req.body;
    if(!mpin || mpin.length !== 4){
        return res.status(400).json({message:'Please proveide a vlaid 4-digit MPIN'})
    }
    const salt = await bcrypt.genSalt(10);
    const hashedMpin = await bcrypt.hash(mpin,salt);

    const user = await User.findByIdAndUpdate(req.user._id,{mpin:hashedMpin},{new:true})
    if(user){
        res.json({message:'MPIN set Sucessfully'})
    }else{
        res.status(400).json({message:'Failed to set MPIN'})
    }
}

const getUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id)
        .select('-password -mpin');

    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ message: 'User Not Found' });
    }
};

module.exports = { registerUser,loginUser,setMpin,getUserProfile };