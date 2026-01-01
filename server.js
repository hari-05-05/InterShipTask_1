//Main Express server 
const express = require('express');
const cors = require('cors'); // Add cors for frontend access
const patientRoutes = require('./routes/patientRoutes'); // Patient routes

const app = express();
const PORT = 3000;

app.use(express.json()); // Parse JSON bodies
app.use(cors()); // Enable CORS

app.use('/patients', patientRoutes); // Mount patient routes

app.get('/', (req, res) => {
  res.send('Patient Management API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
