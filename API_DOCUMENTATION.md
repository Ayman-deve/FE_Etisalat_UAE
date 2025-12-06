# Smart Student TimeSheet API Documentation

## Overview

This is a mock API for retrieving student timesheet data. The API uses POST method with sessionID authentication in the header.

## Endpoint

**POST** `/api/timesheet`

### Request

#### Headers

| Header | Type | Required | Description |
|--------|------|----------|-------------|
| `sessionID` | string | Yes | Encrypted timestamp + Student ID (base64 encoded format: `timestamp_studentId`) |
| `Content-Type` | string | Yes | Should be `application/json` |

#### Body

```json
{
  "studentId": "12345"
}
```

#### SessionID Format

The `sessionID` header should be a base64 encoded string containing `timestamp_studentId`.

Example:
- Timestamp: `1700000000`
- Student ID: `12345`
- Combined: `1700000000_12345`
- Encoded (sessionID): `MTcwMDAwMDAwMF8xMjM0NQ==`

### Response

#### Success Response (200 OK)

```json
{
  "studentId": "12345",
  "studentName": "Ahmed Ali",
  "classes": [
    {
      "id": "1",
      "name": "Mathematics",
      "date": "2024-01-15",
      "startTime": "09:00",
      "endTime": "10:30",
      "dayOfWeek": "Monday"
    },
    {
      "id": "2",
      "name": "Physics",
      "date": "2024-01-15",
      "startTime": "11:00",
      "endTime": "12:30",
      "dayOfWeek": "Monday"
    }
  ]
}
```

#### Error Response (404 Not Found)

```json
{
  "error": "Student with ID 99999 not found"
}
```

## Available Student IDs

For testing purposes, the following student IDs are available:

- `12345` - Ahmed Ali
- `67890` - Fatima Hassan

## Postman Collection

Import the `postman_collection.json` file into Postman to test the API endpoints.

### Setting up SessionID in Postman

1. Create a Pre-request Script in Postman:
```javascript
const timestamp = Date.now();
const studentId = pm.request.body.raw ? JSON.parse(pm.request.body.raw).studentId : "12345";
const sessionID = btoa(`${timestamp}_${studentId}`);
pm.environment.set("sessionID", sessionID);
```

2. Use `{{sessionID}}` in the header value.

## Implementation Notes

- The API is currently implemented as a mock service in the frontend
- SessionID encryption uses simple base64 encoding (for demo purposes)
- In production, use proper encryption algorithms
- The API validates that the sessionID contains the correct student ID

