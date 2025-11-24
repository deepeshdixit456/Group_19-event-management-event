const app = require('../src/app');
const EventModel = require('../src/models/EventModel');

describe('EventModel', () => {
    let eventModel;

    beforeEach(() => {
        eventModel = new EventModel();
    });

    test('should create a new event', () => {
        const eventData = {
            name: 'Test Event',
            date: '2025-12-01',
            location: 'Test Location',
            description: 'Test Description'
        };

        const event = eventModel.createEvent(eventData);
        
        expect(event).toHaveProperty('id');
        expect(event.name).toBe('Test Event');
        expect(event.location).toBe('Test Location');
    });

    test('should get all events', () => {
        const eventData = {
            name: 'Test Event',
            date: '2025-12-01',
            location: 'Test Location',
            description: 'Test Description'
        };

        eventModel.createEvent(eventData);
        const events = eventModel.getAllEvents();
        
        expect(events.length).toBe(1);
    });

    test('should register attendee for event', () => {
        const eventData = {
            name: 'Test Event',
            date: '2025-12-01',
            location: 'Test Location',
            description: 'Test Description',
            capacity: 50
        };

        const event = eventModel.createEvent(eventData);
        const attendeeData = {
            name: 'John Doe',
            email: 'john@example.com'
        };

        const attendee = eventModel.registerAttendee(event.id, attendeeData);
        
        expect(attendee).toHaveProperty('id');
        expect(attendee.name).toBe('John Doe');
    });
});
