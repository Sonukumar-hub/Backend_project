const mongoose = require('mongoose');
require('dotenv').config();

function db() {
    mongoose.connect('mongodb://127.0.0.1:27017/LoginSignup')
        .then(() => {
            console.log('DB connected successfully');
        })
        .catch((e) => {
            console.log('DB connection failed');
            console.log(e);
        });
}

module.exports = db;