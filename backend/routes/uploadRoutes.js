const express = require('express');
const multer = require('multer');
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const Disease = require('../models/Disease');
const Analysis = require('../models/Analysis');

const router = express.Router();

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Analyze plant disease from image
router.post('/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    const imagePath = req.file.path;
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');

    // Call PlantNet API (free tier without API key)
    const plantNetResponse = await identifyPlant(base64Image, req.file.mimetype);

    if (!plantNetResponse.success) {
      // If PlantNet fails, use mock data for demo
      const mockDisease = await getMockDisease();
      return res.json({
        success: true,
        disease: mockDisease,
        message: 'Demo analysis (PlantNet not configured)'
      });
    }

    // Get disease details from database
    const disease = await Disease.findOne({
      name: new RegExp(plantNetResponse.plantName, 'i')
    });

    const analysis = new Analysis({
      imageUrl: imagePath,
      diseaseName: plantNetResponse.plantName,
      confidence: plantNetResponse.confidence,
      analysis: disease ? {
        symptoms: disease.symptoms,
        causes: disease.causes,
        solutions: disease.solutions,
        prevention: disease.prevention
      } : {}
    });

    await analysis.save();

    res.json({
      success: true,
      disease: disease || {
        name: plantNetResponse.plantName,
        symptoms: ['Unable to identify specific disease'],
        causes: ['Please consult with an agricultural expert'],
        solutions: [{ step: '1', description: 'Consult a local agricultural office' }],
        prevention: ['Maintain proper plant care']
      },
      confidence: plantNetResponse.confidence
    });

    // Clean up uploaded file
    fs.unlink(imagePath, err => {
      if (err) console.error('Error deleting file:', err);
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Error analyzing image', details: error.message });
  }
});

// Helper function to identify plants using PlantNet API
async function identifyPlant(base64Image, mimeType) {
  try {
    // This is a simplified version - in production, integrate with PlantNet API
    return {
      success: false,
      plantName: 'Unknown Plant',
      confidence: 0
    };
  } catch (error) {
    console.error('PlantNet API error:', error);
    return { success: false };
  }
}

// Mock disease data for demo
async function getMockDisease() {
  return {
    name: 'Early Blight',
    symptoms: [
      'Brown spots on lower leaves',
      'Concentric rings on affected leaves',
      'Yellow halo around spots',
      'Progressive leaf yellowing'
    ],
    causes: [
      'Fungal infection (Alternaria)',
      'High humidity',
      'Poor air circulation',
      'Overhead watering'
    ],
    solutions: [
      {
        step: '1',
        description: 'Remove affected leaves from the plant'
      },
      {
        step: '2',
        description: 'Apply fungicide spray (Mancozeb or Chlorothalonil)'
      },
      {
        step: '3',
        description: 'Improve air circulation around plants'
      },
      {
        step: '4',
        description: 'Avoid overhead watering - use drip irrigation'
      }
    ],
    prevention: [
      'Mulch around plants to prevent soil splash',
      'Remove lower leaves as plant grows',
      'Practice crop rotation',
      'Provide adequate spacing between plants'
    ],
    severity: 'High'
  };
}

module.exports = router;