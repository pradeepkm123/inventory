const express = require('express');
const router = express.Router();
const dispatchController = require('../controllers/dispatchController');

// Create a new dispatch record
router.post('/', dispatchController.createDispatch);

// Get all dispatch records
router.get('/', dispatchController.getDispatches);



router.get('/:id', dispatchController.getDispatchById);

// Update a dispatch record
router.put('/:id', dispatchController.updateDispatch);

// Delete a dispatch record
router.delete('/:id', dispatchController.deleteDispatch);

module.exports = router;
