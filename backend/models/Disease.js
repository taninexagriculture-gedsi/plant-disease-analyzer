const mongoose = require('mongoose');

const DiseaseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  symptoms: [String],
  causes: [String],
  solutions: [
    {
      step: String,
      description: String
    }
  ],
  prevention: [String],
  severity: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  affectedPlants: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Disease', DiseaseSchema);