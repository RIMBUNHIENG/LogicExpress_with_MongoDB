const Product = require("../models/product")
const DBconnection = require("../config/connectionDB")
DBconnection();

async function InsertMultiProduct()
{
    try{
        // Delete existing products first to avoid duplicates
        await Product.deleteMany({});
        
        const lstproduct = [
            {
                productname:"Gangberg snow ",
                price:400,
                qty:10,
                description:"jeat Klg ha",
                category:"beer"     
            },
            {
                productname:"ABC",
                price:5000,
                qty:50,
                description:"Dak tic 1 hy",
                category:"beer"
                        
            },
            {
                productname:"Ice Late",
                price:6000,
                qty:3,
                description:"pherk k've ot?",
                category:"coffee"
                        
            }
        ];
        // Calculate amount before insert
        lstproduct.forEach(product => {
            product.amount = product.price * product.qty;
        });
        const result = await Product.insertMany(lstproduct);
        console.log("Insert product:",result);
        console.log("Insert product successfully!")
        

    }catch(error)
    {
        console.error("Insert Product error:", error)
    }
    
}
module.exports = InsertMultiProduct;
