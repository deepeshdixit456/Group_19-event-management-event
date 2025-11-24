const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// API endpoint for events (placeholder)
app.get('/api/events', (req, res) => {
    res.json({
        message: 'Events API endpoint',
        events: []
    });
});

// API endpoint for creating events
app.post('/api/events', (req, res) => {
    res.json({
        message: 'Event created successfully',
        event: req.body
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Event Management System running on http://localhost:${PORT}`);
});

module.exports = app;
