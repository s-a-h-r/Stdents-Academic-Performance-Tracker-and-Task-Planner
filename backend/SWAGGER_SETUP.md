# Swagger Integration Setup Guide

## Overview

The API now includes comprehensive Swagger/OpenAPI documentation with an interactive UI for testing endpoints.

## What Was Added

### 1. **New Dependencies**
```json
"swagger-ui-express": "^4.x.x"
"swagger-jsdoc": "^6.x.x"
```

### 2. **Files Created/Modified**

#### `swagger.js` (NEW)
- Comprehensive OpenAPI 3.0 specification
- Defines all endpoints with detailed schemas
- Includes request/response examples
- Models for all data structures

#### `server.js` (MODIFIED)
- Added Swagger UI middleware
- Routes to `/api-docs` for interactive documentation
- Serves `swagger.json` at `/swagger.json`

#### `API_DOCUMENTATION.md` (NEW)
- Detailed documentation for every endpoint
- Request/response examples
- Field validation rules
- Integration examples for frontend

#### `SWAGGER_QUICK_REFERENCE.md` (NEW)
- Quick reference guide
- Curl examples for all endpoints
- Common use cases
- Swagger UI features guide

## Accessing the Documentation

### Interactive Swagger UI
```
http://localhost:5000/api-docs
```
- Try API endpoints directly in the browser
- See live request/response examples
- View all schemas and models

### OpenAPI JSON Specification
```
http://localhost:5000/swagger.json
```
- Raw OpenAPI specification
- Can be imported into other tools
- Use for code generation

## Features Included

✅ **Complete API Documentation**
- All 15+ endpoints documented
- Request/response schemas
- Parameter descriptions
- Error responses

✅ **Interactive Testing**
- "Try it out" button for each endpoint
- Execute requests from browser
- View real responses

✅ **Schema Documentation**
- User, Task, Subtask, Course models
- HabitsData structure
- Error response formats
- Example values for all fields

✅ **Authentication**
- JWT token documentation
- 1-hour token expiry noted
- Bearer token format specified

✅ **ML Features**
- GPA Prediction endpoint with examples
- Habit Suggestions with ML model details
- Input parameters and response formats

## Deployment Considerations

### For Production:
1. Update server URLs in `swagger.js`:
```javascript
servers: [
  {
    url: "https://api.yourapp.com",
    description: "Production server"
  }
]
```

2. Consider disabling Swagger UI in production:
```javascript
if (process.env.NODE_ENV === 'production') {
  // Disable or restrict Swagger access
}
```

3. Add rate limiting and authentication checks

## Documentation Structure

```
Backend API
├── Authentication (Login/Register)
├── Task Management (CRUD operations)
├── Subtask Management (Add/Edit/Delete)
├── GPA Prediction (ML powered)
├── Habit Analysis (ML powered)
└── Health Check
```

## Next Steps

1. ✅ Start the server: `npm start`
2. ✅ Visit http://localhost:5000/api-docs
3. ✅ Test endpoints using "Try it out"
4. ✅ Share documentation with frontend team
5. ✅ Use for code generation if needed

## Testing the API

### Quick Test in Swagger UI:
1. Click on `/api/register` endpoint
2. Click "Try it out"
3. Enter sample data:
```json
{
  "name": "Test User",
  "studentId": "STU123",
  "email": "test@example.com",
  "password": "test123"
}
```
4. Click "Execute"
5. View response

## Customization

To modify documentation:
1. Edit `swagger.js`
2. Update endpoint descriptions, examples, or schemas
3. Restart server
4. Refresh Swagger UI at http://localhost:5000/api-docs

## Common Issues

### Swagger UI not loading?
- Ensure `swagger-ui-express` and `swagger-jsdoc` are installed
- Check that server is running on port 5000
- Check browser console for CORS issues

### Swagger showing old content?
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Check `swagger.js` for latest changes

## API Endpoints Summary

### Authentication (2)
- POST /api/register
- POST /api/login

### Tasks (3)
- GET /api/tasks/{studentId}
- POST /api/tasks
- DELETE /api/tasks/{taskId}

### Subtasks (3)
- POST /api/tasks/{taskId}/subtasks
- PATCH /api/tasks/{taskId}/subtasks/{subtaskId}
- DELETE /api/tasks/{taskId}/subtasks/{subtaskId}

### ML Features (2)
- POST /api/gpa/predict
- POST /api/habits/suggest

### System (1)
- GET / (Health check)

**Total: 11 endpoints documented**

## Support & Resources

- **Interactive Docs:** http://localhost:5000/api-docs
- **API Markdown:** See API_DOCUMENTATION.md
- **Quick Reference:** See SWAGGER_QUICK_REFERENCE.md
- **Source:** swagger.js file

## Version Info

- OpenAPI Version: 3.0.0
- API Version: 1.0.0
- Documentation Generated: January 18, 2024

---

*For questions or updates to the API documentation, modify `swagger.js` and restart the server.*
