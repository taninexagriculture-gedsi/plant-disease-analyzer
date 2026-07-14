# Plant Disease Analyzer - Setup Instructions

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   cp .env.example .env
   ```

4. **Update .env with your MongoDB URI:**
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/plant-disease-analyzer
   NODE_ENV=development
   ```

5. **Start the backend server:**
   ```bash
   npm run dev
   ```
   
   The backend will be running on `http://localhost:5000`

## Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   The frontend will be running on `http://localhost:3000`

## Seeding Disease Data (Optional)

To populate the database with disease data:

1. Start MongoDB
2. Run this command in backend directory:
   ```bash
   node seeds/seedDiseases.js
   ```

Create `backend/seeds/seedDiseases.js`:
```javascript
const mongoose = require('mongoose');
const Disease = require('../models/Disease');
const diseases = require('./diseaseData');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/plant-disease-analyzer')
  .then(async () => {
    await Disease.deleteMany({});
    await Disease.insertMany(diseases);
    console.log('Diseases seeded successfully');
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
```

## Features

✅ Upload plant photos
✅ Get instant disease analysis
✅ Learn why the disease happens
✅ Get treatment solutions
✅ Prevention tips

## File Structure

```
plant-disease-analyzer/
├── backend/
│   ├── models/
│   │   ├── Disease.js
│   │   └── Analysis.js
│   ├── routes/
│   │   ├── uploadRoutes.js
│   │   └── diseaseRoutes.js
│   ├── seeds/
│   │   └── diseaseData.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ImageUpload.jsx
│   │   │   └── Results.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## API Endpoints

- `POST /api/upload/analyze` - Upload and analyze plant image
- `GET /api/diseases` - Get all diseases
- `GET /api/diseases/:id` - Get disease by ID
- `GET /api/diseases/search/:name` - Search disease by name
- `POST /api/diseases` - Create new disease (admin)

## Troubleshooting

**Backend won't connect to MongoDB:**
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env

**Frontend can't connect to backend:**
- Verify backend is running on port 5000
- Check CORS settings in backend/server.js

**Port already in use:**
- Change PORT in .env or vite.config.js
- Or kill the process using the port

## Next Steps

1. Integrate real plant identification API (PlantNet, Google Vision)
2. Add user authentication
3. Add history of analysis
4. Mobile app version
5. Multi-language support