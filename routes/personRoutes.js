const express = require('express');
const router = express.Router();
const Person = require('./../models/person'); 

// POST route to create a new person
router.post('/', async (req, res) => {
  const data = req.body; 

  try {
    const newPerson = new Person(data);
    const savedPerson = await newPerson.save();
    
    console.log('Person data saved successfully');
    res.status(200).json(savedPerson);

  } catch (err) {
    console.error('Error saving person:', err);
    // You should add better error handling here for validation/duplicate key errors (E11000)
    res.status(500).json({ error: 'Internal Server Error' });
  }
});



// GET route to fetch all persons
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



router.get('/:work', async (req, res) => {
  const workType = req.params.work;

  try {
    const persons = await Person.find({ work: workType });
    console.log(`Persons with work type ${workType} fetched successfully`);
    res.status(200).json(persons);
  } catch (err) {
    console.error(`Error fetching persons with work type ${workType}:`, err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});



router.put('/:id', async (req, res) => {
  const personId = req.params.id;
  const updateData = req.body;

  try {
    const updatedPerson = await Person.findByIdAndUpdate(personId, updateData, { new: true });
    if (!updatedPerson) {
      return res.status(404).json({ error: 'Person not found' });
    }

    console.log('Person data updated successfully');
    res.status(200).json(updatedPerson);
  } catch (err) {
    console.error('Error updating person:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}); 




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

module.exports = router;// GET route to fetch persons by work type