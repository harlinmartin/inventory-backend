const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const { validateItem } = require('../middleware/validation');

// GET /api/inventory
router.get('/', inventoryController.getAllItems);

// GET /api/inventory/:id
router.get('/:id', inventoryController.getItemById);

// POST /api/inventory
router.post('/', validateItem, inventoryController.createItem);

// PUT /api/inventory/:id
router.put('/:id', validateItem, inventoryController.updateItem);

// DELETE /api/inventory/:id
router.delete('/:id', inventoryController.deleteItem);

module.exports = router;
