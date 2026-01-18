const axios = require("axios");

// Flask habits endpoint
const HABITS_URL = process.env.HABITS_URL || "http://localhost:5002/habits/predict";

exports.callHabitsMLService = async (data) => {
  const response = await axios.post(HABITS_URL, data);
  return response.data.predicted_exam_score;
};
