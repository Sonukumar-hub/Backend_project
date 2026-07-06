

const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');
const swaggerUi = require('swagger-ui-express')

const authRoutes = require('./src/routes/authRoutes');
const DataBase = require('./src/config/db');


let swaggerDocument = {};
try{
    swaggerDocument = require('./swagger-output.json');
}catch(error){
    console.error('Error loading Swagger document:',err);
}


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
DataBase();

const PORT = process.env.PORT || 3000;
app.use('/api-docs',swaggerUi.serve,swaggerUi.setup(swaggerDocument));


app.get('/', (req, res) => {
    res.send('PhonePe Backend System is running');
});

app.use('/api/auth', authRoutes);
app.use('/api/transaction',require('./src/routes/transactionRoutes'))

app.listen(PORT, () => {
    console.log(`Server running on Port ${PORT}`);
    console.log(`Swagger Docs available at http://localhost:${PORT}/api-docs`);
});