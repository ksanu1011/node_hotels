// Load environment variables FIRST before any other file uses them
require('dotenv').config();

const express = require('express');
const app = express();
const bodyParser = require('body-parser');

// This must run AFTER dotenv has loaded the DB_URL variable
const db = require('./db'); 

// The 'port' variable is redefined and not used correctly, removing the hardcoded value.
// We will use the dynamic PORT constant instead.

app.use(bodyParser.json()); // Middleware to parse JSON request bodies (req.body)

app.get('/', (req, res) => {
  res.send('Hello World!');
});


// Import routes
const menuItemRoutes = require('./routes/menuItemRoutes');  
const personRoutes = require('./routes/personRoutes'); 

// Use routes 
app.use('/menu', menuItemRoutes);
app.use('/persons', personRoutes);

// Define the final PORT to use, defaulting to 3000
const PORT = process.env.PORT || 3000;    


// Start the server, using the dynamic PORT constant
app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});