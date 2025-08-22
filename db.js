const mongoose = require('mongoose')
require('dotenv').config();
mongoose.connect(process.env.MONGOURL);
const db = mongoose.connection;
db.on('connected', () => {
    console.log('Database connected successfully');
})
db.on('disconnected',()=>{
    console.log('Database disconnected');
})
db.on('error',(err)=>{
    console.log("Database conection error:",err.message)
})
module.exports = db;
