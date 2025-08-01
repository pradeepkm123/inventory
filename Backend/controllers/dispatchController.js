// const Dispatch = require('../models/Dispatch');

// // Create a new dispatch record
// exports.createDispatch = async (req, res) => {
//   try {
//     const {
//       invoiceId,
//       modelNo,
//       quantity,
//       price,
//       salePerson,
//       barcodes,
//       customerName,
//       customerAddress,
//       mailId,
//       phoneNumber
//     } = req.body;

//     const newDispatch = new Dispatch({
//       invoiceId,
//       modelNo,
//       quantity,
//       price,
//       salePerson,
//       barcodes,
//       customerName,
//       customerAddress,
//       mailId,
//       phoneNumber
//     });

//     await newDispatch.save();
//     res.status(201).json(newDispatch);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // Get all dispatch records
// exports.getDispatches = async (req, res) => {
//   try {
//     const dispatches = await Dispatch.find().populate({
//       path: 'invoiceId',
//       select: 'invoiceNumber customerName'
//     });
//     res.json(dispatches);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // Update a dispatch record
// exports.updateDispatch = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updateData = req.body;
//     const updatedDispatch = await Dispatch.findByIdAndUpdate(id, updateData, { new: true });
//     if (!updatedDispatch) {
//       return res.status(404).json({ message: 'Dispatch not found' });
//     }
//     res.json(updatedDispatch);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // Delete a dispatch record
// exports.deleteDispatch = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deletedDispatch = await Dispatch.findByIdAndDelete(id);
//     if (!deletedDispatch) {
//       return res.status(404).json({ message: 'Dispatch not found' });
//     }
//     res.json({ message: 'Dispatch deleted successfully' });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

const Dispatch = require('../models/Dispatch');
const Inventory = require('../models/Inventory');

// Create a new dispatch record
exports.createDispatch = async (req, res) => {
  try {
    const {
      invoiceId,
      modelNo,
      quantity,
      price,
      salePerson,
      barcodes,
      customerName,
      customerAddress,
      mailId,
      phoneNumber
    } = req.body;

    // Create the dispatch record
    const newDispatch = new Dispatch({
      invoiceId,
      modelNo,
      quantity,
      price,
      salePerson,
      barcodes,
      customerName,
      customerAddress,
      mailId,
      phoneNumber
    });

    await newDispatch.save();

    // Reduce the quantity in the inventory
    await Inventory.updateOne(
      { modelNo },
      { $inc: { quantity: -quantity } }
    );

    res.status(201).json(newDispatch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all dispatch records
exports.getDispatches = async (req, res) => {
  try {
    const dispatches = await Dispatch.find().populate({
      path: 'invoiceId',
      select: 'invoiceNumber customerName'
    });
    res.json(dispatches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a dispatch record
exports.updateDispatch = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const updatedDispatch = await Dispatch.findByIdAndUpdate(id, updateData, { new: true });
    if (!updatedDispatch) {
      return res.status(404).json({ message: 'Dispatch not found' });
    }
    res.json(updatedDispatch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a dispatch record
exports.deleteDispatch = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedDispatch = await Dispatch.findByIdAndDelete(id);
    if (!deletedDispatch) {
      return res.status(404).json({ message: 'Dispatch not found' });
    }
    res.json({ message: 'Dispatch deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single dispatch by ID
exports.getDispatchById = async (req, res) => {
  try {
    const dispatch = await Dispatch.findById(req.params.id).populate('invoiceId'); // populate if needed
    if (!dispatch) {
      return res.status(404).json({ message: 'Dispatch not found' });
    }
    res.json(dispatch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
