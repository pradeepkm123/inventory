const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true,
  },
  gstNo: {
    type: String,
    required: true,
  },
  address: {
    type: String,
  },
  mailId: {
    type: String,
    required: true,
  },
  phoneNo: {
    type: String,
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
