const express = require('express');
const router = express.Router();
// IMPORTANT: Ensure the model variable name matches the imported model
const MenuItem = require('./../models/menu'); 

// Array of valid taste types for validation (must match the MenuItem schema enum)
const VALID_TASTES = ['sweet', 'spicy', 'savory', 'bitter'];

// --- POST route to create a new menu item (CREATE) ---
router.post('/', async (req, res) => {
  const data = req.body; 

  try {
    // 1. Check if the taste value provided is valid (optional but good practice)
    if (data.taste && !VALID_TASTES.includes(data.taste)) {
        return res.status(400).json({ error: `Invalid taste type: ${data.taste}. Must be one of: ${VALID_TASTES.join(', ')}` });
    }
    
    const newMenuItem = new MenuItem(data);
    const savedMenuItem = await newMenuItem.save();

    console.log('Menu item saved successfully');
    res.status(201).json(savedMenuItem); // Use 201 Created for resource creation
    
  } catch (err) {
    console.error('Error saving menu item:', err);
    
    // 400 Bad Request for Mongoose Validation Errors 
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    
    // Default 500 Internal Server Error for all other issues
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- GET route to fetch all menu items (READ ALL) ---
router.get('/', async (req, res) => {
  try {
    const menuItems = await MenuItem.find();
    
    console.log('Menu items fetched successfully');
    res.status(200).json(menuItems);
  } catch (err) {
    console.error('Error fetching menu items:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- GET route to fetch menu items by taste type (READ FILTERED) ---
router.get('/:taste', async (req, res) => {
    const tasteType = req.params.taste;

    try {
        // 1. Check if the tasteType is a valid enum value
        if (!VALID_TASTES.includes(tasteType)) {
            return res.status(400).json({ error: `Invalid taste type: ${tasteType}. Must be one of: ${VALID_TASTES.join(', ')}` });
        }
        
        // 2. Query the database
        const menuItems = await MenuItem.find({ taste: tasteType });
        
        console.log(`Menu items with taste type ${tasteType} fetched successfully`);
        res.status(200).json(menuItems);

    } catch (err) {
        console.error(`Error fetching menu items with taste type ${tasteType}:`, err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


// --- PUT route to update a menu item by ID (UPDATE) ---
router.put('/:id', async (req, res) => {
    const itemId = req.params.id;
    const updateData = req.body;

    try {
        // Use findByIdAndUpdate with { new: true } and { runValidators: true }
        const updatedItem = await MenuItem.findByIdAndUpdate(itemId, updateData, { 
            new: true,
            runValidators: true // Ensures Mongoose validation runs on update
        });

        if (!updatedItem) {
            return res.status(404).json({ error: 'Menu item not found' });
        }

        console.log('Menu item updated successfully');
        res.status(200).json(updatedItem);

    } catch (err) {
        console.error('Error updating menu item:', err);
        // Handle Mongoose validation errors during update
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: err.message });
        }
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


// --- DELETE route to delete a menu item by ID (DELETE) ---
router.delete('/:id', async (req, res) => {
    const itemId = req.params.id;

    try {
        const deletedItem = await MenuItem.findByIdAndDelete(itemId);

        if (!deletedItem) {
            return res.status(404).json({ error: 'Menu item not found' });
        }

        console.log('Menu item deleted successfully');
        res.status(200).json({ message: 'Menu item deleted successfully' });
    } catch (err) {
        console.error('Error deleting menu item:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;