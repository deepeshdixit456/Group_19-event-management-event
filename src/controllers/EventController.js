const EventModel = require('../models/EventModel');
const eventModel = new EventModel();

class EventController {
    // Get all events
    getAllEvents(req, res) {
        try {
            const events = eventModel.getAllEvents();
            res.json({
                success: true,
                count: events.length,
                data: events
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching events',
                error: error.message
            });
        }
    }

    // Get single event by ID
    getEventById(req, res) {
        try {
            const event = eventModel.getEventById(req.params.id);
            if (event) {
                res.json({
                    success: true,
                    data: event
                });
            } else {
                res.status(404).json({
                    success: false,
                    message: 'Event not found'
                });
            }
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching event',
                error: error.message
            });
        }
    }

    // Create new event
    createEvent(req, res) {
        try {
            const event = eventModel.createEvent(req.body);
            res.status(201).json({
                success: true,
                message: 'Event created successfully',
                data: event
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error creating event',
                error: error.message
            });
        }
    }

    // Update event
    updateEvent(req, res) {
        try {
            const event = eventModel.updateEvent(req.params.id, req.body);
            if (event) {
                res.json({
                    success: true,
                    message: 'Event updated successfully',
                    data: event
                });
            } else {
                res.status(404).json({
                    success: false,
                    message: 'Event not found'
                });
            }
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error updating event',
                error: error.message
            });
        }
    }

    // Delete event
    deleteEvent(req, res) {
        try {
            const event = eventModel.deleteEvent(req.params.id);
            if (event) {
                res.json({
                    success: true,
                    message: 'Event deleted successfully',
                    data: event
                });
            } else {
                res.status(404).json({
                    success: false,
                    message: 'Event not found'
                });
            }
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error deleting event',
                error: error.message
            });
        }
    }

    // Register attendee for event
    registerAttendee(req, res) {
        try {
            const attendee = eventModel.registerAttendee(req.params.id, req.body);
            if (attendee) {
                res.status(201).json({
                    success: true,
                    message: 'Attendee registered successfully',
                    data: attendee
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: 'Unable to register attendee. Event may be full or not found.'
                });
            }
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error registering attendee',
                error: error.message
            });
        }
    }
}

module.exports = new EventController();
