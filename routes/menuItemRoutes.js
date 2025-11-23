const express = require('express');
const router = express.Router();
const menuItem = require('./../models/menu'); 


// POST route to create a new menu item (Create)
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const newMenuItem = new MenuItem(data);
    const savedMenuItem = await newMenuItem.save();

    console.log('Menu item saved successfully');
    res.status(200).json(savedMenuItem);
    
  } catch (err) {
    console.error('Error saving menu item:', err);
    // Best practice: Check for Mongoose validation errors
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET route to fetch all menu items (Read)
router.get('/', async (req, res) => {
  try {
    // Find all documents in the 'MenuItem' collection
    const menuItems = await MenuItem.find();
    
    console.log('Menu items fetched successfully');
    res.status(200).json(menuItems);
  } catch (err) {
    console.error('Error fetching menu items:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;

//comment added