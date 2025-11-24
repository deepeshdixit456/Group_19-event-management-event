class EventModel {
    constructor() {
        this.events = [];
    }

    createEvent(eventData) {
        const event = {
            id: Date.now().toString(),
            name: eventData.name,
            date: eventData.date,
            location: eventData.location,
            description: eventData.description,
            capacity: eventData.capacity || 100,
            attendees: [],
            createdAt: new Date()
        };
        this.events.push(event);
        return event;
    }

    getAllEvents() {
        return this.events;
    }

    getEventById(id) {
        return this.events.find(event => event.id === id);
    }

    updateEvent(id, updateData) {
        const index = this.events.findIndex(event => event.id === id);
        if (index !== -1) {
            this.events[index] = { ...this.events[index], ...updateData };
            return this.events[index];
        }
        return null;
    }

    deleteEvent(id) {
        const index = this.events.findIndex(event => event.id === id);
        if (index !== -1) {
            return this.events.splice(index, 1)[0];
        }
        return null;
    }

    registerAttendee(eventId, attendeeData) {
        const event = this.getEventById(eventId);
        if (event && event.attendees.length < event.capacity) {
            const attendee = {
                id: Date.now().toString(),
                name: attendeeData.name,
                email: attendeeData.email,
                registeredAt: new Date()
            };
            event.attendees.push(attendee);
            return attendee;
        }
        return null;
    }
}

module.exports = EventModel;
