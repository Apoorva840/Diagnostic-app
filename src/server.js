require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const connectDB = require('./config/db');

// Routes
const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/order');
const testRoutes = require('./routes/test');
const userRoutes = require('./routes/user');
const labRoutes = require('./routes/lab');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes); // existing order routes
app.use('/api/tests', testRoutes);
app.use('/api/users', userRoutes);

// Lab routes
// Admin can get all labs: /api/admin/labs
// Lab users can get their reports: /api/orders/lab/reports
app.use('/api/admin/labs', labRoutes);
app.use('/api/orders', labRoutes);
app.use('/api/labs', labRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend is running' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
