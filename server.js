const express = require('express');
const port = process.env.PORT || 3000;
const app = express();
const connectDB = require('./config/connectionDB');
const RouteProduct = require('./routes/productRoute');
// const Dataproduct = require("./Data/InsertData")
// Connect to MongoDB
connectDB();
// calling middleware
app.use(express.json());
app.use('/api', RouteProduct);

// // call function insertproduct
// Dataproduct(); 
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
