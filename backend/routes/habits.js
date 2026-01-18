const express = require("express");
const router = express.Router();

const { suggestFromHabits } = require("../controllers/habitsController");

// POST /api/habits/suggest
router.post("/suggest", suggestFromHabits);

module.exports = router;
