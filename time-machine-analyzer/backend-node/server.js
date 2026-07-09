const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./src/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000', 
  methods: ['GET', 'POST'],
  credentials: true
}));
app.use(express.json());

async function assertDatabaseConnection() {
  try { 
    console.log('Checking database connection');
    const result = await db.query('SELECT NOW()'); 
    console.log('Database connected');
  }
  catch(error){
    console.log('Database connection failed', error);
    process.exit(1);
  }
}

// Basic Route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Traffic Cop (Node API) is running' });
});

async function startServer() {
  await assertDatabaseConnection();

// Start Server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
}

startServer();