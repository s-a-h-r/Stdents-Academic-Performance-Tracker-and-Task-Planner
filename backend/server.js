require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const connectDB = require("./config/db");

const app = express();

/* =======================
   DATABASE CONNECTION
======================= */
connectDB();

/* =======================
   MIDDLEWARE
======================= */
app.use(cors());
app.use(express.json());

/* =======================
   SWAGGER DOCUMENTATION
======================= */
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  swaggerOptions: {
    url: "/swagger.json"
  }
}));
app.get("/swagger.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

/* =======================
   USER SCHEMA
======================= */
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },

  studentId: { type: String, required: true, unique: true }, // ✅ NEW

  email: { type: String, required: true, unique: true },

  password: { type: String, required: true }
});

const User = mongoose.model("User", UserSchema);
const SubtaskSchema = new mongoose.Schema({
  name: String,
  completed: { type: Boolean, default: false }
});

const TaskSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    name: String,
    priority: { type: String, enum: ["High", "Medium", "Low"] },
    completed: { type: Boolean, default: false },
    subtasks: [SubtaskSchema]
  },
  { timestamps: true }
);

const Task = mongoose.model("Task", TaskSchema);


/* =======================
   ROUTES
======================= */

// Health check
app.get("/", (req, res) => {
  res.send("Backend running");
});

/* ---------- REGISTER ---------- */
app.post("/api/register", async (req, res) => {
  try {
    const { name, studentId, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
  name,
  studentId,
  email,
  password: hashedPassword
});


    await user.save();

    res.status(201).json({ message: "Registration successful" });
  } catch (err) {
    res.status(400).json({ error: "Student ID or Email already exists" });
  }
});

/* ---------- LOGIN ---------- */
app.post("/api/login", async (req, res) => {
  try {
    const { studentId, password } = req.body;

const user = await User.findOne({ studentId });

    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
  token,
  studentId: user.studentId,
  name: user.name
});


  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});
app.use("/api/gpa", require("./routes/predict"));
const habitsRoutes = require("./routes/habits");
app.use("/api/habits", habitsRoutes);

// Get tasks for student
app.get("/api/tasks/:studentId", async (req, res) => {
  const tasks = await Task.find({ studentId: req.params.studentId });
  res.json(tasks);
});

// Add task
app.post("/api/tasks", async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json(task);
});

// Delete task
app.delete("/api/tasks/:taskId", async (req, res) => {
  await Task.findByIdAndDelete(req.params.taskId);
  res.json({ message: "Task deleted" });
});

// Add subtask
app.post("/api/tasks/:taskId/subtasks", async (req, res) => {
  const task = await Task.findById(req.params.taskId);
  task.subtasks.push({ name: req.body.name });
  await task.save();
  res.json(task);
});

// Toggle subtask
app.patch("/api/tasks/:taskId/subtasks/:subtaskId", async (req, res) => {
  const task = await Task.findById(req.params.taskId);
  const subtask = task.subtasks.id(req.params.subtaskId);
  subtask.completed = !subtask.completed;

  task.completed =
    task.subtasks.length &&
    task.subtasks.every((s) => s.completed);

  await task.save();
  res.json(task);
});

// Delete subtask
// Delete subtask (FIXED)
app.delete("/api/tasks/:taskId/subtasks/:subtaskId", async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) return res.status(404).json({ error: "Task not found" });

    const sub = task.subtasks.id(req.params.subtaskId);
    if (!sub) return res.status(404).json({ error: "Subtask not found" });

    sub.deleteOne(); // ✅ safer than remove()

    task.completed =
      task.subtasks.length > 0 && task.subtasks.every((s) => s.completed);

    await task.save();
    return res.json(task);
  } catch (err) {
    console.error("DELETE SUBTASK ERROR:", err);
    return res.status(500).json({ error: err.message });
  }
});


/* =======================
   SERVER START
======================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
