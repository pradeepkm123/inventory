const mongoose = require('mongoose');

const InventorySchema = new mongoose.Schema({
    modelNo: { type: String, required: true },
    location: { type: String, required: true },
    quantity: { type: Number, required: true },
    shd: { type: String },
    scannedCodes: { type: String,required: true },
});

module.exports = mongoose.model('Inventory', InventorySchema);
