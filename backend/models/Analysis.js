const mongoose = require('mongoose');

const AnalysisSchema = new mongoose.Schema({
  userId: String,
  imageUrl: String,
  diseaseName: String,
  confidence: Number,
  analysis: {
    symptoms: [String],
    causes: [String],
    solutions: [
      {
        step: String,
        description: String
      }
    ],
    prevention: [String]
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Analysis', AnalysisSchema);