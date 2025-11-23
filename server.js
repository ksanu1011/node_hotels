const express = require('express');
const app = express();
const port = 3000;
// Assuming db.js contains Mongoose connection logic
const db = require('./db'); 
const bodyParser = require('body-parser');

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



// Start the server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});