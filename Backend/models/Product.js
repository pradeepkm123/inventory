const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  brand: { type: String, required: true },
  model: String,
  productDescriptions: String,
  mrp: { type: Number, required: true },
  dealerPrice: { type: Number, required: true },
  uom: String,
  warranty: { type: Number },
  category: String,
  subCategory: String,
  reorderLevel: { type: Number },
  emailTo: String,
  productImage: String,
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
