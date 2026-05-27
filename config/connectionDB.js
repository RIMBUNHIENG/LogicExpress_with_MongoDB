const mongoose = require('mongoose');
const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/RIM_BUNHIENG', {
           
        });
        console.log('MongoDB connected successfully');
    }   catch (error) {   
        console.error('Error connection to MongoDB')     
    }
};
module.exports = connectDB;
