# API Documentation - Event Management System

## Base URL
```
http://localhost:3000/api
```

## Endpoints

### Events

#### Get All Events
```http
GET /api/events
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "1234567890",
      "name": "Tech Conference 2025",
      "date": "2025-12-15",
      "location": "Convention Center",
      "description": "Annual technology conference",
      "capacity": 100,
      "attendees": [],
      "createdAt": "2025-11-23T10:00:00.000Z"
    }
  ]
}
```

#### Get Event by ID
```http
GET /api/events/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1234567890",
    "name": "Tech Conference 2025",
    "date": "2025-12-15",
    "location": "Convention Center",
    "description": "Annual technology conference",
    "capacity": 100,
    "attendees": [],
    "createdAt": "2025-11-23T10:00:00.000Z"
  }
}
```

#### Create Event
```http
POST /api/events
```

**Request Body:**
```json
{
  "name": "Tech Conference 2025",
  "date": "2025-12-15",
  "location": "Convention Center",
  "description": "Annual technology conference",
  "capacity": 100
}
```

**Response:**
```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "id": "1234567890",
    "name": "Tech Conference 2025",
    "date": "2025-12-15",
    "location": "Convention Center",
    "description": "Annual technology conference",
    "capacity": 100,
    "attendees": [],
    "createdAt": "2025-11-23T10:00:00.000Z"
  }
}
```

#### Update Event
```http
PUT /api/events/:id
```

**Request Body:**
```json
{
  "name": "Updated Event Name",
  "capacity": 150
}
```

**Response:**
```json
{
  "success": true,
  "message": "Event updated successfully",
  "data": {
    "id": "1234567890",
    "name": "Updated Event Name",
    "date": "2025-12-15",
    "location": "Convention Center",
    "description": "Annual technology conference",
    "capacity": 150,
    "attendees": [],
    "createdAt": "2025-11-23T10:00:00.000Z"
  }
}
```

#### Delete Event
```http
DELETE /api/events/:id
```

**Response:**
```json
{
  "success": true,
  "message": "Event deleted successfully",
  "data": {
    "id": "1234567890",
    "name": "Tech Conference 2025",
    "date": "2025-12-15",
    "location": "Convention Center",
    "description": "Annual technology conference",
    "capacity": 100,
    "attendees": [],
    "createdAt": "2025-11-23T10:00:00.000Z"
  }
}
```

### Attendees

#### Register Attendee for Event
```http
POST /api/events/:id/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Attendee registered successfully",
  "data": {
    "id": "9876543210",
    "name": "John Doe",
    "email": "john@example.com",
    "registeredAt": "2025-11-23T11:00:00.000Z"
  }
}
```

## Error Responses

All endpoints may return error responses in the following format:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

### Common Status Codes
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## Testing with cURL

### Create an Event
```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tech Conference 2025",
    "date": "2025-12-15",
    "location": "Convention Center",
    "description": "Annual technology conference",
    "capacity": 100
  }'
```

### Get All Events
```bash
curl http://localhost:3000/api/events
```

### Register Attendee
```bash
curl -X POST http://localhost:3000/api/events/1234567890/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com"
  }'
```
