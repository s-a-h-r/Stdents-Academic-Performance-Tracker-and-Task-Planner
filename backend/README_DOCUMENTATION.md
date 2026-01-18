# 📚 Backend API Documentation - Complete Guide

## 🎉 Welcome to Your API Documentation!

Your Study Planner & GPA Predictor API is now fully documented with **Swagger/OpenAPI 3.0**.

---

## 🚀 START HERE

### 1. **Access Interactive Swagger UI**
```
👉 http://localhost:5000/api-docs
```
- ✨ Interactive endpoint testing
- 📝 Try API calls in your browser
- 📋 View all schemas and models
- 🔍 See request/response examples

### 2. **Documentation Files**
Choose what you need:

| File | Best For | When to Use |
|------|----------|------------|
| **DOCUMENTATION_SUMMARY.md** | 📍 **START HERE** | Quick overview of what was created |
| **SWAGGER_QUICK_REFERENCE.md** | ⚡ Quick Lookup | Finding curl examples or endpoint list |
| **API_DOCUMENTATION.md** | 📚 Deep Dive | Understanding all details of endpoints |
| **SWAGGER_SETUP.md** | 🔧 Setup Info | Deployment, customization, troubleshooting |

---

## 📖 Documentation Structure

```
DOCUMENTATION
├── Interactive Resources
│   ├── Swagger UI (http://localhost:5000/api-docs)
│   └── OpenAPI JSON (http://localhost:5000/swagger.json)
│
├── Overview Documents
│   ├── DOCUMENTATION_SUMMARY.md ← Quick overview
│   └── SWAGGER_SETUP.md ← Installation & setup
│
├── Reference Guides
│   ├── SWAGGER_QUICK_REFERENCE.md ← Quick lookup
│   └── API_DOCUMENTATION.md ← Complete reference
│
└── Source Code
    └── swagger.js ← OpenAPI specification
```

---

## 🎯 What's Documented

### ✅ 11 API Endpoints
- 2 Authentication endpoints (Register, Login)
- 3 Task management endpoints (CRUD)
- 3 Subtask management endpoints (CRUD)
- 2 ML features (GPA Prediction, Habit Analysis)
- 1 Health check endpoint

### ✅ Complete Schemas
- User model
- Task & Subtask models
- Course model
- Habits data model
- Error response format

### ✅ Full Examples
- Request/response for every endpoint
- Real curl commands you can run
- JavaScript/Fetch integration examples
- Field validation rules

---

## 🔍 How to Find What You Need

### "I need to test an endpoint quickly"
→ Go to **http://localhost:5000/api-docs**
→ Click endpoint → Click "Try it out" → Enter data → Click "Execute"

### "I need endpoint reference"
→ Read **SWAGGER_QUICK_REFERENCE.md**
→ Contains endpoint table with curl examples

### "I need detailed documentation"
→ Read **API_DOCUMENTATION.md**
→ Contains full specs, validation rules, examples

### "I need to understand setup"
→ Read **SWAGGER_SETUP.md**
→ Contains installation, deployment, troubleshooting

### "I need quick overview"
→ Read **DOCUMENTATION_SUMMARY.md**
→ Contains summary of what was created

---

## 📱 Common Tasks

### Testing an Endpoint

**Option 1: Via Swagger UI (Easiest)**
1. Open http://localhost:5000/api-docs
2. Click on endpoint (e.g., POST /api/login)
3. Click "Try it out"
4. Fill in the form
5. Click "Execute"
6. View response

**Option 2: Via curl (Command Line)**
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"studentId":"STU001","password":"test123"}'
```

**Option 3: Via JavaScript (Frontend)**
```javascript
const response = await fetch('http://localhost:5000/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    studentId: 'STU001',
    password: 'test123'
  })
});
const data = await response.json();
console.log(data);
```

### Finding an Endpoint
→ Check **SWAGGER_QUICK_REFERENCE.md** (table of all endpoints)

### Understanding Request/Response
→ Open **http://localhost:5000/api-docs** and expand endpoint

### Learning Field Requirements
→ Check "Schemas" section in Swagger UI or read **API_DOCUMENTATION.md**

### Getting Integration Examples
→ Read **API_DOCUMENTATION.md** section "Integration Examples"

---

## 🔐 Important Information

### Authentication
- **Type:** JWT (JSON Web Tokens)
- **Expiry:** 1 hour
- **Format:** `Authorization: Bearer <token>`
- **Get Token:** POST `/api/login`

### Validation
- Student ID must be unique
- Email must be unique and valid format
- Password hashed with bcryptjs
- Numeric fields validated (0-100 for percentages, 0-24 for hours)

### Error Handling
- 400: Bad Request (invalid parameters)
- 404: Not Found (resource doesn't exist)
- 500: Server Error

---

## 📊 API Overview

### Authentication (2 endpoints)
- POST `/api/register` - Create account
- POST `/api/login` - Login (returns JWT token)

### Task Management (3 endpoints)
- GET `/api/tasks/{studentId}` - Get all tasks
- POST `/api/tasks` - Create task
- DELETE `/api/tasks/{taskId}` - Delete task

### Subtask Management (3 endpoints)
- POST `/api/tasks/{taskId}/subtasks` - Add subtask
- PATCH `/api/tasks/{taskId}/subtasks/{subtaskId}` - Toggle done
- DELETE `/api/tasks/{taskId}/subtasks/{subtaskId}` - Delete

### ML Features (2 endpoints)
- POST `/api/gpa/predict` - Predict semester GPA
- POST `/api/habits/suggest` - Get habit suggestions

### System (1 endpoint)
- GET `/` - Health check

---

## 🛠️ Setup Verification

✅ **Server Running:** http://localhost:5000
✅ **Swagger UI:** http://localhost:5000/api-docs
✅ **OpenAPI Spec:** http://localhost:5000/swagger.json
✅ **MongoDB:** Connected
✅ **All Dependencies:** Installed

---

## 🚀 Next Steps

### For Frontend Developers
1. Read **SWAGGER_QUICK_REFERENCE.md**
2. Try endpoints at **http://localhost:5000/api-docs**
3. Use curl examples to understand request format
4. Check **API_DOCUMENTATION.md** for integration examples
5. Use response examples to update UI

### For Backend Developers
1. Review **swagger.js** to understand structure
2. Read **SWAGGER_SETUP.md** for customization guide
3. Add new endpoints by updating swagger.js
4. Test changes by restarting server

### For DevOps/Deployment
1. Read **SWAGGER_SETUP.md** deployment section
2. Update server URLs for production
3. Consider disabling Swagger UI in production
4. Set up rate limiting
5. Use OpenAPI spec for automation

---

## 🎓 Learning Paths

### Path 1: Quick API Testing (5 minutes)
1. Open http://localhost:5000/api-docs
2. Try Register endpoint (POST /api/register)
3. Try Login endpoint (POST /api/login)
4. Try a Task endpoint (GET /api/tasks/{studentId})

### Path 2: Complete Understanding (30 minutes)
1. Read DOCUMENTATION_SUMMARY.md (5 min)
2. Read SWAGGER_QUICK_REFERENCE.md (10 min)
3. Test endpoints in Swagger UI (10 min)
4. Read API_DOCUMENTATION.md sections (5 min)

### Path 3: Full Integration (1-2 hours)
1. Read all documentation files (20 min)
2. Test all endpoints in Swagger UI (20 min)
3. Study integration examples (10 min)
4. Implement in your frontend (30+ min)

---

## 📚 File Contents Summary

### DOCUMENTATION_SUMMARY.md
```
- ✅ What was created
- 🎯 Quick access links
- 📋 Endpoint summary
- 💡 Usage examples
- 📞 Support information
```

### SWAGGER_QUICK_REFERENCE.md
```
- 🚀 Getting started guide
- 📋 Endpoints summary table
- 📝 Example requests (5+)
- 🎯 Common use cases
- ⚠️ Error codes reference
```

### API_DOCUMENTATION.md
```
- 📖 Full endpoint specifications
- 📝 Request/response examples
- 🔍 Field validation details
- 💻 Frontend integration code
- 🔐 Authentication details
```

### SWAGGER_SETUP.md
```
- 📦 What was installed
- 📁 File structure
- 🚀 Deployment guide
- 🔧 Customization instructions
- 🐛 Troubleshooting tips
```

---

## 💡 Pro Tips

1. **Use Swagger UI for testing** - Much easier than curl for beginners
2. **Check error responses** - Learn what makes a 400 error
3. **Start with registration** - Test the full flow (register → login → task)
4. **Read field descriptions** - Every field is documented in schemas
5. **Try the Try-it-out feature** - Interactive testing in browser

---

## 🔗 Quick Links

| Resource | URL |
|----------|-----|
| **Swagger UI** | http://localhost:5000/api-docs |
| **OpenAPI Spec** | http://localhost:5000/swagger.json |
| **Server Health** | http://localhost:5000/ |

---

## ❓ FAQs

**Q: How do I test an endpoint?**
A: Open http://localhost:5000/api-docs, find endpoint, click "Try it out", fill form, click "Execute"

**Q: Where is the full documentation?**
A: Read API_DOCUMENTATION.md (1000+ lines with every detail)

**Q: How do I get curl examples?**
A: Check SWAGGER_QUICK_REFERENCE.md or click endpoint in Swagger UI

**Q: What's my JWT token valid for?**
A: 1 hour - You need to login again after expiry

**Q: Where are the ML features documented?**
A: Search API_DOCUMENTATION.md for "GPA Prediction" or "Habits"

**Q: How do I add a new endpoint?**
A: Update swagger.js and restart server (see SWAGGER_SETUP.md)

---

## 🎉 You're All Set!

Your API documentation is complete and ready to use!

**Start exploring at:** http://localhost:5000/api-docs

---

*Generated: January 18, 2024*
*OpenAPI Version: 3.0.0*
*API Version: 1.0.0*

For detailed help, refer to the documentation files above. Happy coding! 🚀
