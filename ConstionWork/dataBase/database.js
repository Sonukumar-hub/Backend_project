const mongoose = require('mongoose')
require("dotenv").config()
const db = ()=>{
    mongoose.connect(process.env.DATABASE)
    .then(()=>{
        console.log("Db Cconnected sucessfully");
    })
    .catch(()=>{
        console.log("Db Connection failed ");
    })
}

module.exports = db;