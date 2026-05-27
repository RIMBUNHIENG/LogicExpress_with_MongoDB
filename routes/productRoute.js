const express = require('express');
const router = express.Router();
const controllerProduct = require('../controllers/productController');
//create product
router.post("/product", controllerProduct.createProduct);
// get all products
router.get("/Products", controllerProduct.getAllProducts);
// get product by id
router.get("/productid/:id", controllerProduct.getProductById);
router.get("/productname/:name", controllerProduct.getproductByName);
module.exports = router;
//get product by name 
router.get("/productname/:name", controllerProduct.getproductByName);
module.exports = router;
