const express = require('express');
const Disease = require('../models/Disease');

const router = express.Router();

// Get all diseases
router.get('/', async (req, res) => {
  try {
    const diseases = await Disease.find();
    res.json(diseases);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching diseases' });
  }
});

// Get disease by ID
router.get('/:id', async (req, res) => {
  try {
    const disease = await Disease.findById(req.params.id);
    if (!disease) {
      return res.status(404).json({ error: 'Disease not found' });
    }
    res.json(disease);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching disease' });
  }
});

// Search diseases by name
router.get('/search/:name', async (req, res) => {
  try {
    const disease = await Disease.findOne({
      name: new RegExp(req.params.name, 'i')
    });
    if (!disease) {
      return res.status(404).json({ error: 'Disease not found' });
    }
    res.json(disease);
  } catch (error) {
    res.status(500).json({ error: 'Error searching disease' });
  }
});

// Create new disease (for admin/seeding)
router.post('/', async (req, res) => {
  try {
    const newDisease = new Disease(req.body);
    await newDisease.save();
    res.status(201).json(newDisease);
  } catch (error) {
    res.status(500).json({ error: 'Error creating disease', details: error.message });
  }
});

module.exports = router;