const Product = require("../models/product");
//insert product into database
exports.createProduct = async (req, res) => {
  try {
    const Addpro = new Product(req.body);
    await Addpro.save();
    res.status(201).json(Addpro);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
//get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
///get product by id
exports.getProductById = async (req, res) => {
  try {
    const productid = await Product.findById(req.params.id);
    if (!productid) {
      return res.status(404).json({ message: "ProductId not found" });
    }
    res.status(200).json(productid);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//update product by id
exports.updateProductById = async (req, res) => {
  try {
    const updatepro = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//get product by name
exports.getproductByName = async (req, res) => {
  {
    try {
      const name = req.params.name;
      const productname = await Product.find({
        productname: { $regex: name, $options: "i" },
      });
      res.status(200).json(productname);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
};
