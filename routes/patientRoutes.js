// routes/patientRoutes.js - Complete CRUD operations for patients
const express = require('express');
const router = express.Router();

// In-memory patient data (replace with database in production)
let patients = [
  {id: 1, name: 'Arun', age: 23, coronaResult: 'Negative'},
  {id: 2, name: 'Bala', age: 25, coronaResult: 'Positive'}
];

console.log('Patients loaded:', patients);

// CREATE - Add new patient (POST /api/patients)
router.post('/', (req, res) => {
  const newPatient = {
    id: patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1,
    name: req.body.name,
    age: req.body.age,
    coronaResult: req.body.coronaResult
  };
  patients.push(newPatient);
  res.status(201).json({ message: 'Patient added successfully', patient: newPatient });
});

// READ - Get all patients (GET /api/patients)
router.get('/', (req, res) => {
  console.log('GET /api/patients called, sending:', patients); // Log on request
  res.json(patients);
});

// READ - Get patient by ID (GET /api/patients/:id)
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const patient = patients.find(p => p.id === id);
  if (patient) {
    res.json(patient);
  } else {
    res.status(404).json({ message: 'Patient not found' });
  }
});

// UPDATE - Update patient by ID (PUT /api/patients/:id)
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const patientIndex = patients.findIndex(p => p.id === id);
  if (patientIndex !== -1) {
    patients[patientIndex] = { ...patients[patientIndex], ...req.body };
    res.json({ message: 'Patient updated successfully', patient: patients[patientIndex] });
  } else {
    res.status(404).json({ message: 'Patient not found' });
  }
});

// UPDATE Multiple - Bulk update patients (PUT /api/patients - like your student example)
router.put('/', (req, res) => {
  const updates = req.body; // Array of {id, name, age, coronaResult}
  updates.forEach(update => {
    const patientIndex = patients.findIndex(p => p.id === update.id);
    if (patientIndex !== -1) {
      patients[patientIndex] = { ...patients[patientIndex], ...update };
    }
  });
  res.json({ message: 'Patients updated successfully', patients });
});

// DELETE - Delete patient by ID (DELETE /api/patients/:id)
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const patientIndex = patients.findIndex(p => p.id === id);
  if (patientIndex !== -1) {
    patients.splice(patientIndex, 1);
    res.json({ message: 'Patient deleted successfully' });
  } else {
    res.status(404).json({ message: 'Patient not found' });
  }
});

module.exports = router; 
