const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Study Planner & GPA Predictor API",
      version: "1.0.0",
      description: "API documentation for the Study Planner and GPA Predictor application. This API provides endpoints for user authentication, task management, GPA prediction, and study habit analysis.",
      contact: {
        name: "API Support",
        email: "support@example.com"
      }
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Development server"
      },
      {
        url: "https://api.example.com",
        description: "Production server"
      }
    ],
    components: {
      schemas: {
        User: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              description: "User ID"
            },
            name: {
              type: "string",
              description: "User's full name"
            },
            studentId: {
              type: "string",
              description: "Student ID (unique)"
            },
            email: {
              type: "string",
              format: "email",
              description: "User's email address (unique)"
            }
          },
          required: ["name", "studentId", "email", "password"]
        },
        Task: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              description: "Task ID"
            },
            studentId: {
              type: "string",
              description: "Student ID who owns the task"
            },
            name: {
              type: "string",
              description: "Task name"
            },
            priority: {
              type: "string",
              enum: ["High", "Medium", "Low"],
              description: "Task priority level"
            },
            completed: {
              type: "boolean",
              description: "Task completion status"
            },
            subtasks: {
              type: "array",
              items: {
                $ref: "#/components/schemas/Subtask"
              }
            },
            createdAt: {
              type: "string",
              format: "date-time"
            },
            updatedAt: {
              type: "string",
              format: "date-time"
            }
          }
        },
        Subtask: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              description: "Subtask ID"
            },
            name: {
              type: "string",
              description: "Subtask name"
            },
            completed: {
              type: "boolean",
              description: "Subtask completion status",
              default: false
            }
          }
        },
        Course: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "Course name"
            },
            credit: {
              type: "number",
              description: "Course credits"
            },
            ct_score: {
              type: "number",
              description: "Continuous Teaching score"
            },
            attendance: {
              type: "number",
              description: "Attendance percentage"
            },
            study_hours: {
              type: "number",
              description: "Study hours per week"
            }
          },
          required: ["name", "credit", "ct_score", "attendance"]
        },
        HabitsData: {
          type: "object",
          properties: {
            studentId: {
              type: "string",
              description: "Student ID"
            },
            study_hours_per_day: {
              type: "number",
              description: "Study hours per day"
            },
            social_media_hours: {
              type: "number",
              description: "Social media usage hours per day"
            },
            attendance_percentage: {
              type: "number",
              description: "Class attendance percentage (0-100)"
            },
            sleep_hours: {
              type: "number",
              description: "Sleep hours per day"
            },
            exercise_frequency: {
              type: "number",
              description: "Exercise frequency per week"
            }
          },
          required: [
            "studentId",
            "study_hours_per_day",
            "social_media_hours",
            "attendance_percentage",
            "sleep_hours",
            "exercise_frequency"
          ]
        },
        LoginRequest: {
          type: "object",
          properties: {
            studentId: {
              type: "string",
              description: "Student ID"
            },
            password: {
              type: "string",
              format: "password",
              description: "User password"
            }
          },
          required: ["studentId", "password"]
        },
        LoginResponse: {
          type: "object",
          properties: {
            token: {
              type: "string",
              description: "JWT authentication token (expires in 1 hour)"
            },
            studentId: {
              type: "string",
              description: "Student ID"
            },
            name: {
              type: "string",
              description: "User's name"
            }
          }
        },
        GPAPredictionRequest: {
          type: "object",
          properties: {
            student_id: {
              type: "string",
              description: "Student ID"
            },
            semester_no: {
              type: "number",
              description: "Semester number"
            },
            courses: {
              type: "array",
              items: {
                $ref: "#/components/schemas/Course"
              },
              description: "Array of courses for GPA calculation"
            }
          },
          required: ["student_id", "semester_no", "courses"]
        },
        GPAPredictionResponse: {
          type: "object",
          properties: {
            predictedGPA: {
              type: "number",
              description: "Predicted GPA for the semester"
            }
          }
        },
        HabitsSuggestionResponse: {
          type: "object",
          properties: {
            predicted_exam_score: {
              type: "number",
              description: "Predicted exam score based on habits"
            },
            level: {
              type: "string",
              enum: ["Low", "Medium", "High"],
              description: "Habit level recommendation"
            },
            suggestions: {
              type: "array",
              items: {
                type: "string"
              },
              description: "Personalized study habit suggestions"
            }
          }
        },
        Error: {
          type: "object",
          properties: {
            error: {
              type: "string",
              description: "Error message"
            }
          }
        },
        SuccessMessage: {
          type: "object",
          properties: {
            message: {
              type: "string",
              description: "Success message"
            }
          }
        }
      },
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },
    paths: {
      "/": {
        get: {
          tags: ["Health Check"],
          summary: "Health check endpoint",
          description: "Verify that the backend server is running",
          responses: {
            200: {
              description: "Server is running",
              content: {
                "text/plain": {
                  example: "Backend running"
                }
              }
            }
          }
        }
      },
      "/api/register": {
        post: {
          tags: ["Authentication"],
          summary: "Register a new user",
          description: "Create a new user account with name, student ID, email, and password",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    name: {
                      type: "string",
                      example: "John Doe"
                    },
                    studentId: {
                      type: "string",
                      example: "STU001"
                    },
                    email: {
                      type: "string",
                      format: "email",
                      example: "john@example.com"
                    },
                    password: {
                      type: "string",
                      format: "password",
                      example: "securePassword123"
                    }
                  },
                  required: ["name", "studentId", "email", "password"]
                }
              }
            }
          },
          responses: {
            201: {
              description: "User registered successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: {
                        type: "string",
                        example: "Registration successful"
                      }
                    }
                  }
                }
              }
            },
            400: {
              description: "Student ID or Email already exists",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            }
          }
        }
      },
      "/api/login": {
        post: {
          tags: ["Authentication"],
          summary: "Login user",
          description: "Authenticate user with student ID and password. Returns JWT token.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LoginRequest" }
              }
            }
          },
          responses: {
            200: {
              description: "Login successful",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/LoginResponse" }
                }
              }
            },
            400: {
              description: "Invalid credentials",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            },
            500: {
              description: "Server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            }
          }
        }
      },
      "/api/tasks/{studentId}": {
        get: {
          tags: ["Tasks"],
          summary: "Get all tasks for a student",
          description: "Retrieve all tasks belonging to a specific student",
          parameters: [
            {
              name: "studentId",
              in: "path",
              required: true,
              description: "Student ID",
              schema: {
                type: "string"
              }
            }
          ],
          responses: {
            200: {
              description: "List of tasks",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Task" }
                  }
                }
              }
            }
          }
        }
      },
      "/api/tasks": {
        post: {
          tags: ["Tasks"],
          summary: "Create a new task",
          description: "Create a new task for a student",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    studentId: {
                      type: "string",
                      description: "Student ID"
                    },
                    name: {
                      type: "string",
                      example: "Prepare for Math exam"
                    },
                    priority: {
                      type: "string",
                      enum: ["High", "Medium", "Low"],
                      example: "High"
                    }
                  },
                  required: ["studentId", "name", "priority"]
                }
              }
            }
          },
          responses: {
            201: {
              description: "Task created successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Task" }
                }
              }
            }
          }
        }
      },
      "/api/tasks/{taskId}": {
        delete: {
          tags: ["Tasks"],
          summary: "Delete a task",
          description: "Delete a task by ID",
          parameters: [
            {
              name: "taskId",
              in: "path",
              required: true,
              description: "Task ID",
              schema: {
                type: "string"
              }
            }
          ],
          responses: {
            200: {
              description: "Task deleted successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/SuccessMessage" }
                }
              }
            },
            404: {
              description: "Task not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            }
          }
        }
      },
      "/api/tasks/{taskId}/subtasks": {
        post: {
          tags: ["Subtasks"],
          summary: "Add a subtask",
          description: "Add a new subtask to an existing task",
          parameters: [
            {
              name: "taskId",
              in: "path",
              required: true,
              description: "Task ID",
              schema: {
                type: "string"
              }
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    name: {
                      type: "string",
                      example: "Chapter 1 review"
                    }
                  },
                  required: ["name"]
                }
              }
            }
          },
          responses: {
            200: {
              description: "Subtask added successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Task" }
                }
              }
            },
            404: {
              description: "Task not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            }
          }
        }
      },
      "/api/tasks/{taskId}/subtasks/{subtaskId}": {
        patch: {
          tags: ["Subtasks"],
          summary: "Toggle subtask completion",
          description: "Toggle the completion status of a subtask",
          parameters: [
            {
              name: "taskId",
              in: "path",
              required: true,
              description: "Task ID",
              schema: {
                type: "string"
              }
            },
            {
              name: "subtaskId",
              in: "path",
              required: true,
              description: "Subtask ID",
              schema: {
                type: "string"
              }
            }
          ],
          responses: {
            200: {
              description: "Subtask toggled successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Task" }
                }
              }
            },
            404: {
              description: "Task or subtask not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            }
          }
        },
        delete: {
          tags: ["Subtasks"],
          summary: "Delete a subtask",
          description: "Delete a subtask from a task",
          parameters: [
            {
              name: "taskId",
              in: "path",
              required: true,
              description: "Task ID",
              schema: {
                type: "string"
              }
            },
            {
              name: "subtaskId",
              in: "path",
              required: true,
              description: "Subtask ID",
              schema: {
                type: "string"
              }
            }
          ],
          responses: {
            200: {
              description: "Subtask deleted successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Task" }
                }
              }
            },
            404: {
              description: "Task or subtask not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            },
            500: {
              description: "Server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            }
          }
        }
      },
      "/api/gpa/predict": {
        post: {
          tags: ["GPA Prediction"],
          summary: "Predict semester GPA",
          description: "Predict the GPA for a given semester based on course information, attendance, and study hours using ML model",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    student_id: {
                      type: "string",
                      example: "STU001"
                    },
                    semester_no: {
                      type: "number",
                      example: 1
                    },
                    courses: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          name: {
                            type: "string",
                            example: "Mathematics"
                          },
                          credit: {
                            type: "number",
                            example: 4
                          },
                          ct_score: {
                            type: "number",
                            example: 85
                          },
                          attendance: {
                            type: "number",
                            example: 90
                          },
                          study_hours: {
                            type: "number",
                            example: 10
                          }
                        },
                        required: ["name", "credit", "ct_score", "attendance"]
                      },
                      minItems: 1
                    }
                  },
                  required: ["student_id", "semester_no", "courses"]
                }
              }
            }
          },
          responses: {
            200: {
              description: "GPA prediction successful",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/GPAPredictionResponse" }
                }
              }
            },
            400: {
              description: "Invalid input parameters",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            },
            500: {
              description: "Server or ML service error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            }
          }
        }
      },
      "/api/habits/suggest": {
        post: {
          tags: ["Habits & Study Tips"],
          summary: "Get study habit suggestions",
          description: "Analyze student's daily habits (study hours, sleep, exercise, etc.) and receive personalized study habit improvement suggestions based on ML prediction",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/HabitsData" }
              }
            }
          },
          responses: {
            200: {
              description: "Habit suggestions generated successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/HabitsSuggestionResponse" }
                }
              }
            },
            400: {
              description: "Invalid input parameters or missing required fields",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            },
            500: {
              description: "Server or ML service error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Error" }
                }
              }
            }
          }
        }
      }
    }
  },
  apis: []
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
