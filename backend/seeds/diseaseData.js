const diseases = [
  {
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
      { step: '1', description: 'Remove affected leaves from the plant' },
      { step: '2', description: 'Apply fungicide spray (Mancozeb or Chlorothalonil)' },
      { step: '3', description: 'Improve air circulation around plants' },
      { step: '4', description: 'Avoid overhead watering - use drip irrigation' }
    ],
    prevention: [
      'Mulch around plants to prevent soil splash',
      'Remove lower leaves as plant grows',
      'Practice crop rotation',
      'Provide adequate spacing between plants'
    ],
    severity: 'High',
    affectedPlants: ['Tomato', 'Potato']
  },
  {
    name: 'Powdery Mildew',
    symptoms: [
      'White powdery coating on leaves',
      'Leaves curl and become distorted',
      'Stunted plant growth',
      'Yellowing of affected leaves'
    ],
    causes: [
      'Fungal infection',
      'Low humidity with moderate temperatures',
      'Poor air circulation',
      'Overcrowding of plants'
    ],
    solutions: [
      { step: '1', description: 'Remove severely infected leaves' },
      { step: '2', description: 'Apply sulfur-based fungicide spray' },
      { step: '3', description: 'Increase air circulation around plants' },
      { step: '4', description: 'Prune densely packed vegetation' }
    ],
    prevention: [
      'Provide adequate plant spacing',
      'Avoid high nitrogen fertilizers',
      'Water at soil level, not foliage',
      'Maintain moderate humidity levels'
    ],
    severity: 'Medium',
    affectedPlants: ['Cucumber', 'Squash', 'Melon', 'Grape']
  },
  {
    name: 'Leaf Spot',
    symptoms: [
      'Small circular spots on leaves',
      'Brown or black centers with yellow borders',
      'Spots may coalesce and cause leaf death',
      'Premature leaf drop'
    ],
    causes: [
      'Fungal or bacterial infection',
      'Wet foliage conditions',
      'High humidity',
      'Overhead watering'
    ],
    solutions: [
      { step: '1', description: 'Remove infected leaves immediately' },
      { step: '2', description: 'Apply copper-based fungicide' },
      { step: '3', description: 'Improve water drainage' },
      { step: '4', description: 'Switch to drip irrigation method' }
    ],
    prevention: [
      'Avoid wetting leaves when watering',
      'Provide good air circulation',
      'Practice crop rotation',
      'Remove plant debris regularly'
    ],
    severity: 'Medium',
    affectedPlants: ['Lettuce', 'Spinach', 'Strawberry']
  },
  {
    name: 'Root Rot',
    symptoms: [
      'Wilting despite adequate moisture',
      'Dark, mushy roots',
      'Stunted growth',
      'Yellow or brown leaves',
      'Foul smell from soil'
    ],
    causes: [
      'Fungal or bacterial infection',
      'Waterlogged soil',
      'Poor drainage',
      'Compacted soil'
    ],
    solutions: [
      { step: '1', description: 'Reduce watering frequency' },
      { step: '2', description: 'Improve soil drainage by adding compost' },
      { step: '3', description: 'Remove severely affected plants' },
      { step: '4', description: 'Apply fungicide to soil if available' }
    ],
    prevention: [
      'Use well-draining soil',
      'Avoid overwatering',
      'Ensure proper container drainage',
      'Rotate crops regularly'
    ],
    severity: 'High',
    affectedPlants: ['Most vegetables', 'Most fruits']
  },
  {
    name: 'Pest Damage',
    symptoms: [
      'Small holes in leaves',
      'Discolored patches',
      'Sticky residue on leaves',
      'Visible insects on plant'
    ],
    causes: [
      'Aphids, mites, beetles, or other insects',
      'Poor plant health attracting pests',
      'Monoculture farming'
    ],
    solutions: [
      { step: '1', description: 'Identify the specific pest' },
      { step: '2', description: 'Use neem oil or organic pesticide spray' },
      { step: '3', description: 'Remove heavily infested leaves' },
      { step: '4', description: 'Consider introducing natural predators' }
    ],
    prevention: [
      'Plant companion plants to repel pests',
      'Maintain plant health with proper nutrition',
      'Regularly inspect plants',
      'Use row covers to protect seedlings'
    ],
    severity: 'Medium',
    affectedPlants: ['Most vegetables and fruits']
  }
];

module.exports = diseases;