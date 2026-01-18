# API Documentation - Study Planner & GPA Predictor

## Overview
This is a comprehensive API documentation for the Study Planner and GPA Predictor application. The API provides endpoints for user authentication, task management, GPA prediction, and study habit analysis.

## Quick Start

### Accessing Swagger UI
Once the server is running, access the interactive Swagger documentation:
- **URL:** `http://localhost:5000/api-docs`
- This provides a user-friendly interface to explore and test all API endpoints

### Base URL
- Development: `http://localhost:5000`
- Production: `https://api.example.com` (if deployed)

---

## Authentication

### User Registration
**Endpoint:** `POST /api/register`

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "studentId": "STU001",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (201):**
```json
{
  "message": "Registration successful"
}
```

**Response (400):**
```json
{
  "error": "Student ID or Email already exists"
}
```

---

### User Login
**Endpoint:** `POST /api/login`

Authenticate user with student ID and password. Returns JWT token valid for 1 hour.

**Request Body:**
```json
{
  "studentId": "STU001",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "studentId": "STU001",
  "name": "John Doe"
}
```

**Response (400):**
```json
{
  "error": "Invalid credentials"
}
```

---

## Task Management

### Get All Tasks for a Student
**Endpoint:** `GET /api/tasks/{studentId}`

Retrieve all tasks belonging to a specific student.

**Parameters:**
- `studentId` (path, required): Student ID

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "studentId": "STU001",
    "name": "Prepare for Math exam",
    "priority": "High",
    "completed": false,
    "subtasks": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Chapter 1 review",
        "completed": false
      }
    ],
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

---

### Create a New Task
**Endpoint:** `POST /api/tasks`

Create a new task for a student.

**Request Body:**
```json
{
  "studentId": "STU001",
  "name": "Prepare for Math exam",
  "priority": "High"
}
```

**Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "studentId": "STU001",
  "name": "Prepare for Math exam",
  "priority": "High",
  "completed": false,
  "subtasks": [],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

---

### Delete a Task
**Endpoint:** `DELETE /api/tasks/{taskId}`

Delete a task by ID.

**Parameters:**
- `taskId` (path, required): Task ID

**Response (200):**
```json
{
  "message": "Task deleted"
}
```

---

## Subtask Management

### Add a Subtask
**Endpoint:** `POST /api/tasks/{taskId}/subtasks`

Add a new subtask to an existing task.

**Parameters:**
- `taskId` (path, required): Task ID

**Request Body:**
```json
{
  "name": "Chapter 1 review"
}
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "studentId": "STU001",
  "name": "Prepare for Math exam",
  "priority": "High",
  "completed": false,
  "subtasks": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Chapter 1 review",
      "completed": false
    }
  ]
}
```

---

### Toggle Subtask Completion
**Endpoint:** `PATCH /api/tasks/{taskId}/subtasks/{subtaskId}`

Toggle the completion status of a subtask. Also updates parent task completion if all subtasks are done.

**Parameters:**
- `taskId` (path, required): Task ID
- `subtaskId` (path, required): Subtask ID

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "studentId": "STU001",
  "name": "Prepare for Math exam",
  "priority": "High",
  "completed": true,
  "subtasks": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Chapter 1 review",
      "completed": true
    }
  ]
}
```

---

### Delete a Subtask
**Endpoint:** `DELETE /api/tasks/{taskId}/subtasks/{subtaskId}`

Delete a subtask from a task.

**Parameters:**
- `taskId` (path, required): Task ID
- `subtaskId` (path, required): Subtask ID

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "studentId": "STU001",
  "name": "Prepare for Math exam",
  "priority": "High",
  "completed": false,
  "subtasks": []
}
```

---

## GPA Prediction

### Predict Semester GPA
**Endpoint:** `POST /api/gpa/predict`

Predict the GPA for a given semester based on course information, attendance, and study hours using an ML model.

**Request Body:**
```json
{
  "student_id": "STU001",
  "semester_no": 1,
  "courses": [
    {
      "name": "Mathematics",
      "credit": 4,
      "ct_score": 85,
      "attendance": 90,
      "study_hours": 10
    },
    {
      "name": "Physics",
      "credit": 3,
      "ct_score": 78,
      "attendance": 85,
      "study_hours": 8
    }
  ]
}
```

**Response (200):**
```json
{
  "predictedGPA": 3.75
}
```

**Response (400):**
```json
{
  "error": "studentId/student_id and semester/semester_no are required"
}
```

**Response (400):**
```json
{
  "error": "Courses are required"
}
```

**Course Object Fields:**
- `name` (string, required): Course name
- `credit` or `credits` (number, required): Course credits
- `ct_score` or `ctScore` (number, required): Continuous Teaching score
- `attendance` (number, required): Attendance percentage (0-100)
- `study_hours` or `studyHours` (number, optional): Study hours per week

**ML Model Details:**
- Calculates weighted averages based on course credits
- Inputs: weighted CT score, weighted attendance, weighted study hours, total credits
- Returns: Predicted GPA for the semester

---

## Study Habits & Suggestions

### Get Study Habit Suggestions
**Endpoint:** `POST /api/habits/suggest`

Analyze student's daily habits (study hours, sleep, exercise, etc.) and receive personalized study habit improvement suggestions based on ML prediction.

**Request Body:**
```json
{
  "studentId": "STU001",
  "study_hours_per_day": 5,
  "social_media_hours": 3,
  "attendance_percentage": 85,
  "sleep_hours": 7,
  "exercise_frequency": 3
}
```

**Response (200):**
```json
{
  "predicted_exam_score": 78,
  "level": "Medium",
  "suggestions": [
    "Increase study hours to 6-7 per day for better performance",
    "Try to reduce social media usage to 1-2 hours per day",
    "Maintain consistent attendance - it directly impacts exam scores",
    "Ensure you're getting 8 hours of sleep for optimal cognitive function",
    "Continue regular exercise - it helps maintain focus and reduces stress"
  ]
}
```

**Response (400):**
```json
{
  "error": "Invalid value for study_hours_per_day"
}
```

**Request Fields:**
- `studentId` (string, required): Student ID
- `study_hours_per_day` (number, required): Daily study hours (0-24)
- `social_media_hours` (number, required): Daily social media hours (0-24)
- `attendance_percentage` (number, required): Class attendance (0-100)
- `sleep_hours` (number, required): Daily sleep hours (0-24)
- `exercise_frequency` (number, required): Weekly exercise frequency (0-7)

**Response Fields:**
- `predicted_exam_score` (number): Predicted exam score based on habits (0-100)
- `level` (string): Habit level - "Low" (<50), "Medium" (50-75), "High" (>75)
- `suggestions` (array): Personalized recommendations for habit improvement

**Habit Level Classification:**
- **Low** (score < 50): Urgent improvements needed in study habits
- **Medium** (50-75): Good habits but room for optimization
- **High** (> 75): Excellent study habits, maintain current routine

---

## Health Check

### Server Status
**Endpoint:** `GET /`

Verify that the backend server is running.

**Response (200):**
```
Backend running
```

---

## Error Handling

All error responses follow this format:

```json
{
  "error": "Error description"
}
```

**Common HTTP Status Codes:**
- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request parameters
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server-side error

---

## Authentication Notes

- JWT tokens are valid for **1 hour**
- Include token in request headers for protected endpoints (if implemented)
- Format: `Authorization: Bearer <token>`
- Tokens expire after 1 hour and new login is required

---

## Field Validation

### Student ID
- Must be unique
- Required for registration and login
- Used to track user's tasks and predictions

### Email
- Must be unique
- Must be valid email format
- Used for account recovery

### Password
- Hashed with bcryptjs (10 salt rounds)
- Never stored or transmitted in plain text
- Minimum 6 characters recommended

### Numeric Fields
- CT Score: 0-100
- Attendance: 0-100 (percentage)
- Study Hours: 0-24 (per day)
- Credits: > 0 integer value
- Sleep Hours: 0-24 (per day)
- Exercise Frequency: 0-7 (per week)

---

## Integration Examples

### Frontend Implementation (JavaScript/Fetch)

**Register User:**
```javascript
const register = async (name, studentId, email, password) => {
  const response = await fetch('http://localhost:5000/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, studentId, email, password })
  });
  return response.json();
};
```

**Login:**
```javascript
const login = async (studentId, password) => {
  const response = await fetch('http://localhost:5000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studentId, password })
  });
  const data = await response.json();
  localStorage.setItem('token', data.token);
  return data;
};
```

**Predict GPA:**
```javascript
const predictGPA = async (studentId, semester, courses) => {
  const response = await fetch('http://localhost:5000/api/gpa/predict', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      student_id: studentId,
      semester_no: semester,
      courses: courses
    })
  });
  return response.json();
};
```

**Get Habit Suggestions:**
```javascript
const getHabitSuggestions = async (habits) => {
  const response = await fetch('http://localhost:5000/api/habits/suggest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(habits)
  });
  return response.json();
};
```

---

## Rate Limiting

No rate limiting currently implemented. It's recommended to add rate limiting for production deployment.

---

## Version History

| Version | Date       | Changes                                   |
|---------|------------|-------------------------------------------|
| 1.0.0   | 2024-01-18 | Initial API release with core features    |

---

## Support

For API support or issues, please contact: support@example.com

---

*Last Updated: January 18, 2024*
