import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import restaurantRoutes from './routes/restaurants';
import initDatabase from './db/init';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initDatabase();

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/config', (req, res) => {
  res.json({
    office: {
      latitude: parseFloat(process.env.OFFICE_LAT || '37.7749'),
      longitude: parseFloat(process.env.OFFICE_LNG || '-122.4194')
    }
  });
});

app.use('/api/restaurants', restaurantRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📍 Office location: ${process.env.OFFICE_LAT}, ${process.env.OFFICE_LNG}`);
});

export default app;
