# Testing Documentation

## Overview
This document describes the test suite for the Study Planner application, covering both backend and frontend components.

## Backend Testing

### Test Setup

#### Jest Configuration
The backend uses Jest for unit testing. Configuration is in `jest.config.js`:
- Test environment: Node.js
- Test files location: `tests/**/*.test.js`
- Coverage thresholds: 70% for all metrics

#### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

### Backend Test Files

#### 1. **habitsController.test.js**
Tests the habits suggestion controller that analyzes student habits.

**Test Cases:**
- Missing studentId validation
- Invalid numeric field validation
- Valid input processing
- Sleep hours suggestions (< 7 hours)
- Study time suggestions (< 2 hours/day)
- Social media reduction suggestions (> 3 hours)
- Score classification (Low < 50, Medium 50-75, High > 75)
- ML service error handling

**Key Functions Tested:**
- `suggestFromHabits()` - Main endpoint for habit-based suggestions

#### 2. **predictController.test.js**
Tests the GPA prediction controller.

**Test Cases:**
- Missing studentId/semester validation
- Empty courses array validation
- Zero total credits validation
- Valid GPA prediction
- Alternative field name handling (credits, ctScore, studyHours)
- Weighted average calculations
- Single and multiple course scenarios
- ML service error handling
- Flask API error responses
- Zero study hours handling

**Key Functions Tested:**
- `predictSemesterGPA()` - Main endpoint for GPA prediction

#### 3. **mlService.test.js**
Tests the ML service that communicates with Flask backend.

**Test Cases:**
- Correct API endpoint calls
- Predicted GPA extraction
- Low/high GPA prediction handling
- Connection errors (ECONNREFUSED)
- Invalid parameter handling

**Key Functions Tested:**
- `callMLService()` - Calls Flask prediction API

#### 4. **habitsMLService.test.js**
Tests the habits ML service communication.

**Test Cases:**
- Correct API data transmission
- Predicted exam score extraction
- Low/high score prediction
- Connection error handling
- Invalid parameter handling

**Key Functions Tested:**
- `callHabitsMLService()` - Calls Flask habits API

### Mock Configuration

The tests use Jest mocks for:
- **axios** - HTTP requests to Flask backend
- **Services** - ML service dependencies

Example:
```javascript
jest.mock("../services/habitsMLService");
callHabitsMLService.mockResolvedValue(85);
```

---

## Frontend Testing

### Test Setup

#### Jest Configuration
The frontend uses Jest with React Testing Library. Configuration is in `jest.config.js`:
- Test environment: jsdom
- CSS modules: identity-obj-proxy (mocked)
- Coverage thresholds: 50% for all metrics

#### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Frontend Test Files

#### 1. **App.test.js**
Tests the main App component and routing.

**Test Cases:**
- Component renders without crashing
- Redirects to login when not authenticated
- Redirects to home when authenticated
- Login page protection
- Route protection (/home, /tracker, /planner)
- Authenticated users redirected from login
- Unknown routes handled
- localStorage token checking

**Key Features Tested:**
- Route guards
- Authentication state management
- Navigation flow

#### 2. **AuthPage.test.js**
Tests authentication (login/signup) functionality.

**Test Cases:**
- Login form rendering
- Toggle between login/signup views
- Email format validation
- Password length validation
- Successful login with valid credentials
- Failed login error handling
- Token storage in localStorage
- Signup with matching password validation
- Mismatched password handling
- Network error handling
- Loading state during API calls

**Key Features Tested:**
- Form validation
- API communication
- Token management
- Error handling

#### 3. **Home.test.js**
Tests the home dashboard component.

**Test Cases:**
- Component renders
- Dashboard title display
- Study statistics display
- Token handling
- User information display
- Navigation to tracker
- Navigation to planner
- Logout functionality
- Loading state
- API error handling
- Data refresh functionality
- Study recommendations display

**Key Features Tested:**
- Data fetching
- User dashboard
- Navigation
- Statistics display

#### 4. **Tracker.test.js**
Tests the study activity tracker component.

**Test Cases:**
- Component rendering
- Study activity log display
- Adding new study sessions
- Total study hours calculation
- Date range filtering
- Subject-wise breakdown
- Editing study sessions
- Deleting study sessions
- Session duration validation
- Streak information display
- API error handling
- Data export functionality
- Activity charts
- Weekly statistics

**Key Features Tested:**
- CRUD operations
- Data filtering
- Statistics calculation
- Data visualization

#### 5. **StudyPlanner.test.js**
Tests the study planning component.

**Test Cases:**
- Component rendering
- Weekly schedule display
- Creating new study plans
- Adding subjects
- Setting time slots
- AI recommendation generation
- Editing existing plans
- Deleting plans
- Study hours validation
- Subject priority management
- Break interval configuration
- Plan saving to backend
- Plan creation error handling
- Current plan detail display

**Key Features Tested:**
- Plan management
- Schedule creation
- AI integration
- Validation

### Mock Configuration

The frontend tests mock:
- **axios** - HTTP requests to backend API
- **localStorage** - Local storage operations
- **React Router** - Navigation components

Example:
```javascript
jest.mock("axios");
axios.get.mockResolvedValue({
  data: { totalStudyHours: 24 }
});
```

---

## Test Coverage

### Backend Coverage Goals
- Controllers: 100% coverage
- Services: 100% coverage
- Routes: 80% coverage
- Overall: 70% minimum

### Frontend Coverage Goals
- Pages/Components: 80% coverage
- Hooks: 70% coverage
- Utilities: 90% coverage
- Overall: 50% minimum

---

## Running Full Test Suite

### Backend
```bash
cd backend
npm install
npm test
```

### Frontend
```bash
cd frontend
npm install
npm test -- --coverage
```

---

## Best Practices

### Writing Tests
1. **Arrange-Act-Assert pattern:**
   ```javascript
   // Arrange
   const input = { /* setup */ };
   
   // Act
   const result = await function(input);
   
   // Assert
   expect(result).toEqual(expected);
   ```

2. **Mock external dependencies:**
   - API calls
   - Database queries
   - External services

3. **Test both success and failure cases**

4. **Use descriptive test names:**
   ```javascript
   it("should return error when required field is missing", () => {
     // test
   });
   ```

### Debugging Tests
```bash
# Run single test file
npm test -- habitsController.test.js

# Run tests matching pattern
npm test -- --testNamePattern="validation"

# Debug mode
node --inspect-brk node_modules/.bin/jest --runInBand
```

---

## CI/CD Integration

Tests should be run on:
1. Pre-commit (husky + lint-staged recommended)
2. Pull requests
3. Before deployment

Example GitHub Actions workflow:
```yaml
- name: Run Backend Tests
  run: cd backend && npm test

- name: Run Frontend Tests
  run: cd frontend && npm test -- --coverage
```

---

## Common Issues & Solutions

### Issue: Tests failing locally but passing in CI
- Clear node_modules and reinstall
- Check for hardcoded paths
- Verify environment variables

### Issue: Mocks not working
- Ensure mocks are defined before imports
- Clear mocks between tests using `jest.clearAllMocks()`
- Check mock paths match exactly

### Issue: Async tests timing out
- Increase timeout: `jest.setTimeout(10000)`
- Ensure promises are returned/awaited
- Check for unresolved promises

---

## Further Reading
- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Best Practices](https://testingjavascript.com/)
