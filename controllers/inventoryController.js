let inventory = require('../model/inventoryData');

// Simple ID generator without external libraries
const generateId = () => Date.now().toString();

const getAllItems = (req, res, next) => {
    try {
        let result = [...inventory];
        const { category, quantity, search } = req.query;

        if (category) {
            result = result.filter(item => item.category.toLowerCase() === category.toLowerCase());
        }

        if (quantity !== undefined) {
            const qty = parseInt(quantity, 10);
            if (!isNaN(qty)) {
                result = result.filter(item => item.quantity === qty);
            }
        }

        if (search) {
            result = result.filter(item => 
                item.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

const getItemById = (req, res, next) => {
    try {
        const { id } = req.params;
        const item = inventory.find(i => i.id === id);
        
        if (!item) {
            const err = new Error('Item not found');
            err.status = 404;
            throw err;
        }

        res.status(200).json(item);
    } catch (error) {
        next(error);
    }
};

const createItem = (req, res, next) => {
    try {
        const { name, category, quantity, price } = req.body;
        
        const newItem = {
            id: generateId(),
            name,
            category,
            quantity,
            price
        };

        inventory.push(newItem);
        res.status(201).json(newItem);
    } catch (error) {
        next(error);
    }
};

const updateItem = (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, category, quantity, price } = req.body;
        
        const index = inventory.findIndex(i => i.id === id);
        
        if (index === -1) {
            const err = new Error('Item not found');
            err.status = 404;
            throw err;
        }

        inventory[index] = {
            ...inventory[index],
            name,
            category,
            quantity,
            price
        };

        res.status(200).json(inventory[index]);
    } catch (error) {
        next(error);
    }
};

const deleteItem = (req, res, next) => {
    try {
        const { id } = req.params;
        const index = inventory.findIndex(i => i.id === id);

        if (index === -1) {
            const err = new Error('Item not found');
            err.status = 404;
            throw err;
        }

        const deletedItem = inventory.splice(index, 1);
        res.status(200).json({ message: 'Item deleted successfully', deletedItem: deletedItem[0] });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllItems,
    getItemById,
    createItem,
    updateItem,
    deleteItem
};
