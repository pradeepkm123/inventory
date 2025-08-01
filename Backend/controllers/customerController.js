// const Customer = require('../models/CustomerModel');

// // Get all customers
// exports.getCustomers = async (req, res) => {
//   try {
//     const customers = await Customer.find();
//     res.status(200).json(customers);
//   } catch (error) {
//     res.status(500).json({ message: 'Failed to fetch customers' });
//   }
// };

// // Create new customer
// exports.createCustomer = async (req, res) => {
//   try {
//     const newCustomer = new Customer(req.body);
//     await newCustomer.save();
//     res.status(201).json(newCustomer);
//   } catch (error) {
//     res.status(400).json({ message: 'Failed to create customer' });
//   }
// };

// // Update customer
// exports.updateCustomer = async (req, res) => {
//   try {
//     const updatedCustomer = await Customer.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true }
//     );
//     res.status(200).json(updatedCustomer);
//   } catch (error) {
//     res.status(400).json({ message: 'Failed to update customer' });
//   }
// };

// // Delete customer
// exports.deleteCustomer = async (req, res) => {
//   try {
//     await Customer.findByIdAndDelete(req.params.id);
//     res.status(200).json({ message: 'Customer deleted' });
//   } catch (error) {
//     res.status(500).json({ message: 'Failed to delete customer' });
//   }
// };



const Customer = require('../models/CustomerModel');

// Get all customers
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch customers' });
  }
};

// Create new customer
exports.createCustomer = async (req, res) => {
  try {
    const newCustomer = new Customer(req.body);
    await newCustomer.save();
    res.status(201).json(newCustomer);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create customer' });
  }
};

// Update customer
exports.updateCustomer = async (req, res) => {
  try {
    const updatedCustomer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedCustomer);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update customer' });
  }
};

// Delete customer
exports.deleteCustomer = async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Customer deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete customer' });
  }
};

