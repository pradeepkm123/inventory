const Product = require('../models/Product');

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const {
      brand,
      model,
      productDescriptions,
      mrp,
      dealerPrice,
      uom,
      warranty,
      category,
      subCategory,
      reorderLevel,
      emailTo
    } = req.body;

    const product = new Product({
      brand,
      model,
      productDescriptions,
      mrp: Number(mrp),
      dealerPrice: Number(dealerPrice),
      uom,
      warranty: Number(warranty),
      category,
      subCategory,
      reorderLevel: Number(reorderLevel),
      emailTo,
      productImage: req.file ? req.file.filename : null,
    });

    const saved = await product.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
