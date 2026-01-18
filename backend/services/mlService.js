const axios = require("axios");

const ML_URL = "http://127.0.0.1:5001/predict";

exports.callMLService = async (data) => {
  const response = await axios.post(ML_URL, data);
  return response.data.predicted_gpa; // ✅ matches Flask output
};
