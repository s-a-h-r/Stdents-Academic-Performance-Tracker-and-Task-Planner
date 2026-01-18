const { callHabitsMLService } = require("../services/habitsMLService");

exports.suggestFromHabits = async (req, res) => {
  try {
    const {
      studentId,
      study_hours_per_day,
      social_media_hours,
      attendance_percentage,
      sleep_hours,
      exercise_frequency
    } = req.body;

    if (!studentId) {
      return res.status(400).json({ error: "studentId is required" });
    }

    // ✅ basic validation (numbers)
    const toNum = (v) => Number(v);
    const payload = {
      study_hours_per_day: toNum(study_hours_per_day),
      social_media_hours: toNum(social_media_hours),
      
      attendance_percentage: toNum(attendance_percentage),
      sleep_hours: toNum(sleep_hours),
      exercise_frequency: toNum(exercise_frequency)
    };

    // check required fields
    const required = [
      "study_hours_per_day",
      "social_media_hours",
      "attendance_percentage",
      "sleep_hours",
      "exercise_frequency"
    ];
    for (const k of required) {
      if (Number.isNaN(payload[k])) {
        return res.status(400).json({ error: `Invalid value for ${k}` });
      }
    }

    // ✅ Call Flask habits model
    const predicted_exam_score = await callHabitsMLService(payload);

    // ✅ Convert to level
    let level = "Medium";
    if (predicted_exam_score < 50) level = "Low";
    else if (predicted_exam_score > 75) level = "High";

    // ✅ Suggestion rules (simple, viva-friendly)
    const suggestions = [];

    if (payload.sleep_hours < 7) {
      suggestions.push("Try to get 7–8 hours of sleep for better focus and memory.");
    }
    if (payload.study_hours_per_day < 2) {
      suggestions.push("Increase study time to at least 2 hours/day using short focused sessions.");
    }
    if (payload.social_media_hours > 3) {
      suggestions.push("Reduce social media to under 2–3 hours/day (use app limits or timers).");
    }
    if (payload.attendance_percentage < 75) {
      suggestions.push("Improve attendance—consistent classes usually improve exam performance.");
    }
    if (payload.exercise_frequency < 2) {
      suggestions.push("Add light exercise 2–3 times/week to improve energy and concentration.");
    }

    if (suggestions.length === 0) {
      suggestions.push("Your habits look balanced. Maintain consistency and revise regularly.");
    }

    return res.json({
      predicted_exam_score: Math.round(predicted_exam_score),
      level,
      suggestions
    });

  } catch (err) {
    console.error("❌ HABITS ERROR:", err);
    if (err.response) {
      console.error("❌ Flask status:", err.response.status);
      console.error("❌ Flask data:", err.response.data);
    }
    return res.status(500).json({ error: err.message || "Habits suggestion failed" });
  }
};
