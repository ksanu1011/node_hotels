const express = require('express');
const router = express.Router();
// Assuming this path is correct for your Person model
const Person = require('./../models/person'); 

// Array of valid work types for validation (must match the Person schema enum)
const VALID_WORK_TYPES = ['chef', 'waiter', 'manager', 'cleaner'];

// --- POST route to create a new person (CREATE) ---
router.post('/', async (req, res) => {
  const data = req.body; 

  try {
    const newPerson = new Person(data);
    const savedPerson = await newPerson.save();
    
    console.log('Person data saved successfully');
    res.status(201).json(savedPerson); // Use 201 Created for resource creation

  } catch (err) {
    console.error('Error saving person:', err);
    
    // 400 Bad Request for Mongoose Validation Errors (missing required field, bad enum)
    if (err.name === 'ValidationError') {
        return res.status(400).json({ error: err.message });
    }
    // 409 Conflict for MongoDB Duplicate Key Error (Unique constraints like mobile/email)
    if (err.code === 11000) {
        return res.status(409).json({ error: 'Data conflict: Mobile or Email already exists.' });
    }
    
    // Default 500 Internal Server Error for all other issues
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- GET route to fetch all persons (READ ALL) ---
router.get('/', async (req, res) => {
  try {
    const persons = await Person.find();
    console.log('Persons data fetched successfully');
    res.status(200).json(persons);
  } catch (err) {
    console.error('Error fetching persons:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- GET route to fetch persons by work type (READ FILTERED) ---
router.get('/:work', async (req, res) => {
  const workType = req.params.work;

  try {
    // Check if the workType is a valid enum value
    if (!VALID_WORK_TYPES.includes(workType)) {
        return res.status(400).json({ error: `Invalid work type: ${workType}. Must be one of: ${VALID_WORK_TYPES.join(', ')}` });
    }
    
    const persons = await Person.find({ work: workType });
    console.log(`Persons with work type ${workType} fetched successfully`);
    res.status(200).json(persons);
  } catch (err) {
    console.error(`Error fetching persons with work type ${workType}:`, err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- PUT route to update a person by ID (UPDATE) ---
router.put('/:id', async (req, res) => {
  const personId = req.params.id;
  const updateData = req.body;

  try {
    // Run validators to ensure the update data (like 'work' or 'email') is valid
    const updatedPerson = await Person.findByIdAndUpdate(personId, updateData, { 
        new: true, 
        runValidators: true // IMPORTANT: Ensures Mongoose validation runs on update
    });
    
    if (!updatedPerson) {
      return res.status(404).json({ error: 'Person not found' });
    }

    console.log('Person data updated successfully');
    res.status(200).json(updatedPerson);
  } catch (err) {
    console.error('Error updating person:', err);
    
    // Implement error handling similar to POST for validation/duplicate key errors
    if (err.name === 'ValidationError') {
        return res.status(400).json({ error: err.message });
    }
    if (err.code === 11000) {
        return res.status(409).json({ error: 'Data conflict: Cannot update to duplicate mobile/email.' });
    }
    
    res.status(500).json({ error: 'Internal Server Error' });
  }
}); 

// --- DELETE route to delete a person by ID (DELETE) ---
router.delete('/:id', async (req, res) => {
  const personId = req.params.id;

  try {
    const deletedPerson = await Person.findByIdAndDelete(personId);
    
    if (!deletedPerson) {
      return res.status(404).json({ error: 'Person not found' });
    }

    console.log('Person data deleted successfully');
    res.status(200).json({ message: 'Person deleted successfully' });
  } catch (err) {
    console.error('Error deleting person:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;