const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Import routes
const eventRoutes = require('./routes/eventRoutes');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// API routes
app.use('/api', eventRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Event Management System running on http://localhost:${PORT}`);
});

module.exports = app;
