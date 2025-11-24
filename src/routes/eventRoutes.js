const express = require('express');
const router = express.Router();
const EventController = require('../controllers/EventController');

// Event routes
router.get('/events', EventController.getAllEvents);
router.get('/events/:id', EventController.getEventById);
router.post('/events', EventController.createEvent);
router.put('/events/:id', EventController.updateEvent);
router.delete('/events/:id', EventController.deleteEvent);

// Attendee registration route
router.post('/events/:id/register', EventController.registerAttendee);

module.exports = router;
