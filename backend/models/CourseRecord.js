const mongoose = require("mongoose");

const CourseRecordSchema = new mongoose.Schema({
  student_id: String,
  semester_no: Number,
  course_id: String,

  attendance: Number,
  ct_score: Number,
  study_hours: Number,
  credit: Number,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("CourseRecord", CourseRecordSchema);
