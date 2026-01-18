const express = require("express");
const { predictSemesterGPA } = require("../controllers/predictController");

const router = express.Router();

router.post("/predict", predictSemesterGPA);

module.exports = router;
