const express = require('express')
const app = express();
require('dotenv').config();
const cookieParser = require('cookie-parser');


const db = require('./dataBase/database')
db();

const auth = require('./route/login_logoutRoute')

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');
app.use('/images', express.static('images'));

app.use('/api',auth);

app.get('/home',(req,res)=>{
    console.log("Working Sucessfully");
    res.render('home')
})


const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log(`server listen at port ${PORT}`);
})