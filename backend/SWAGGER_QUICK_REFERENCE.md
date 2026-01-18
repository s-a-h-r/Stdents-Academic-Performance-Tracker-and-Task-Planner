# Swagger API Documentation - Quick Reference

## 🚀 Getting Started

### Access Swagger UI
Open your browser and navigate to:
```
http://localhost:5000/api-docs
```

This provides an interactive interface where you can:
- ✅ View all available endpoints
- ✅ Test API calls directly in the browser
- ✅ See request/response formats
- ✅ Check error responses
- ✅ View all schemas and models

---

## 📋 API Endpoints Summary

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | Register new user |
| POST | `/api/login` | Login and get JWT token |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks/{studentId}` | Get all tasks for student |
| POST | `/api/tasks` | Create new task |
| DELETE | `/api/tasks/{taskId}` | Delete task |

### Subtasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tasks/{taskId}/subtasks` | Add subtask |
| PATCH | `/api/tasks/{taskId}/subtasks/{subtaskId}` | Toggle subtask completion |
| DELETE | `/api/tasks/{taskId}/subtasks/{subtaskId}` | Delete subtask |

### ML Features
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/gpa/predict` | Predict semester GPA using ML |
| POST | `/api/habits/suggest` | Get habit suggestions using ML |

### System
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |

---

## 📝 Example Requests

### 1. Register User
```bash
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "studentId": "STU001",
    "email": "john@example.com",
    "password": "secure123"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "STU001",
    "password": "secure123"
  }'
```

### 3. Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "STU001",
    "name": "Study for exam",
    "priority": "High"
  }'
```

### 4. Predict GPA
```bash
curl -X POST http://localhost:5000/api/gpa/predict \
  -H "Content-Type: application/json" \
  -d '{
    "student_id": "STU001",
    "semester_no": 1,
    "courses": [
      {
        "name": "Math",
        "credit": 4,
        "ct_score": 85,
        "attendance": 90,
        "study_hours": 10
      }
    ]
  }'
```

### 5. Get Habit Suggestions
```bash
curl -X POST http://localhost:5000/api/habits/suggest \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "STU001",
    "study_hours_per_day": 5,
    "social_media_hours": 3,
    "attendance_percentage": 85,
    "sleep_hours": 7,
    "exercise_frequency": 3
  }'
```

---

## 🔍 Swagger UI Features

### Try It Out
1. Click on any endpoint in Swagger UI
2. Click the "Try it out" button
3. Fill in parameters and request body
4. Click "Execute"
5. View the response

### Schemas
All request/response models are documented under "Schemas" section showing:
- Field names and types
- Required fields
- Field descriptions
- Example values

### Models Referenced
- `User` - User registration/login model
- `Task` - Task model with subtasks
- `Subtask` - Subtask model
- `Course` - Course for GPA prediction
- `HabitsData` - Student habits data
- `Error` - Error response format

---

## 🎯 Common Use Cases

### Student Registration Flow
1. POST `/api/register` → Register user
2. POST `/api/login` → Get JWT token
3. Save token locally (1 hour expiry)

### Task Management Flow
1. POST `/api/tasks` → Create task
2. POST `/api/tasks/{taskId}/subtasks` → Add subtasks
3. GET `/api/tasks/{studentId}` → View all tasks
4. PATCH `/api/tasks/{taskId}/subtasks/{subtaskId}` → Mark as done
5. DELETE `/api/tasks/{taskId}` → Delete task

### GPA Prediction Flow
1. Collect course data (credit, CT score, attendance)
2. POST `/api/gpa/predict` → Get predicted GPA
3. Display results to student

### Habit Analysis Flow
1. Collect student habits
2. POST `/api/habits/suggest` → Get suggestions
3. Display habit level and recommendations

---

## 🔒 Authentication

- JWT tokens valid for **1 hour**
- Token provided in login response
- Use in headers: `Authorization: Bearer <token>`

---

## ⚠️ Error Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (invalid parameters) |
| 404 | Not Found |
| 500 | Server Error |

---

## 📦 Installation & Setup

The Swagger documentation has been automatically integrated into your API. No additional setup needed!

### Files Modified:
- `server.js` - Added Swagger UI middleware
- `swagger.js` - Created comprehensive Swagger specification

### Packages Added:
- `swagger-ui-express` - UI for Swagger
- `swagger-jsdoc` - Swagger specification generator

---

## 🔗 Additional Resources

- **Full Documentation:** See `API_DOCUMENTATION.md` for detailed endpoint info
- **OpenAPI Spec:** Available at `http://localhost:5000/swagger.json`
- **Interactive Docs:** Available at `http://localhost:5000/api-docs`

---

## 📞 Support

For API issues or questions, refer to:
- `API_DOCUMENTATION.md` for detailed endpoint documentation
- Swagger UI for interactive testing
- Check server logs for error details

---

*Swagger Documentation Generated: January 18, 2024*
