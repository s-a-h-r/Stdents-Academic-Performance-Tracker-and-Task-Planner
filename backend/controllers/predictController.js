const { callMLService } = require("../services/mlService");

exports.predictSemesterGPA = async (req, res) => {
  try {
    const student_id = req.body.student_id || req.body.studentId;
    const semester_no = req.body.semester_no || req.body.semester;
    const courses = req.body.courses || [];

    if (!student_id || !semester_no) {
      return res.status(400).json({ error: "studentId/student_id and semester/semester_no are required" });
    }

    if (!Array.isArray(courses) || courses.length === 0) {
      return res.status(400).json({ error: "Courses are required" });
    }

    let totalCredit = 0;
    let ctSum = 0;
    let attSum = 0;
    let studySum = 0;

    courses.forEach((c) => {
      const credit = Number(c.credit ?? c.credits);
      const ct = Number(c.ct_score ?? c.ctScore);
      const att = Number(c.attendance);
      const study = Number(c.study_hours ?? c.studyHours ?? 0);

      totalCredit += credit;
      ctSum += ct * credit;
      attSum += att * credit;
      studySum += study * credit;
    });

    if (totalCredit <= 0) {
      return res.status(400).json({ error: "Total credits must be > 0" });
    }

    const payload = {
      weighted_ct_score: ctSum / totalCredit,
      weighted_attendance: attSum / totalCredit,
      weighted_study_hours: studySum / totalCredit,
      total_credit: totalCredit
    };

    const predictedGPA = await callMLService(payload);

    return res.json({ predictedGPA });
  } catch (err) {
  // ✅ print the real error in backend terminal
  console.error("❌ PREDICT ERROR:", err);

  // ✅ if axios failed, print Flask response too
  if (err.response) {
    console.error("❌ Flask status:", err.response.status);
    console.error("❌ Flask data:", err.response.data);
  }

  return res.status(500).json({
    error: err.message,
    details: err.response?.data || null
  });
}

};
