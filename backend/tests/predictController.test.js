const { predictSemesterGPA } = require("../controllers/predictController");
const { callMLService } = require("../services/mlService");

jest.mock("../services/mlService");

describe("Predict Controller", () => {
  let req, res;

  beforeEach(() => {
    req = {
      body: {}
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis()
    };
  });

  describe("predictSemesterGPA", () => {
    it("should return 400 error if studentId/student_id is missing", async () => {
      req.body = {
        semester_no: 1,
        courses: [
          { credit: 3, ct_score: 25, attendance: 85, study_hours: 3 }
        ]
      };

      await predictSemesterGPA(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "studentId/student_id and semester/semester_no are required"
      });
    });

    it("should return 400 error if semester is missing", async () => {
      req.body = {
        studentId: "123",
        courses: [
          { credit: 3, ct_score: 25, attendance: 85, study_hours: 3 }
        ]
      };

      await predictSemesterGPA(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "studentId/student_id and semester/semester_no are required"
      });
    });

    it("should return 400 error if courses array is empty", async () => {
      req.body = {
        studentId: "123",
        semester_no: 1,
        courses: []
      };

      await predictSemesterGPA(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Courses are required"
      });
    });

    it("should return 400 error if courses is not an array", async () => {
      req.body = {
        studentId: "123",
        semester_no: 1,
        courses: "not an array"
      };

      await predictSemesterGPA(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Courses are required"
      });
    });

    it("should return 400 error if total credits is 0", async () => {
      req.body = {
        studentId: "123",
        semester_no: 1,
        courses: [
          { credit: 0, ct_score: 25, attendance: 85, study_hours: 3 },
          { credit: 0, ct_score: 20, attendance: 80, study_hours: 2 }
        ]
      };

      await predictSemesterGPA(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Total credits must be > 0"
      });
    });

    it("should predict GPA for valid input", async () => {
      callMLService.mockResolvedValue(3.8);

      req.body = {
        studentId: "123",
        semester_no: 1,
        courses: [
          { credit: 3, ct_score: 25, attendance: 85, study_hours: 3 },
          { credit: 4, ct_score: 23, attendance: 90, study_hours: 4 }
        ]
      };

      await predictSemesterGPA(req, res);

      expect(res.json).toHaveBeenCalledWith({ predictedGPA: 3.8 });
    });

    it("should handle alternative field names (credits, ctScore, studyHours)", async () => {
      callMLService.mockResolvedValue(3.5);

      req.body = {
        student_id: "456",
        semester: 2,
        courses: [
          { credits: 3, ctScore: 24, attendance: 80, studyHours: 3 }
        ]
      };

      await predictSemesterGPA(req, res);

      expect(callMLService).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith({ predictedGPA: 3.5 });
    });

    it("should calculate weighted averages correctly", async () => {
      callMLService.mockResolvedValue(3.6);

      req.body = {
        studentId: "123",
        semester_no: 1,
        courses: [
          { credit: 3, ct_score: 30, attendance: 90, study_hours: 4 },
          { credit: 2, ct_score: 20, attendance: 80, study_hours: 2 }
        ]
      };

      await predictSemesterGPA(req, res);

      const payload = callMLService.mock.calls[0][0];
      const expectedWeightedCT = (30 * 3 + 20 * 2) / 5; // (90 + 40) / 5 = 26
      const expectedWeightedAttendance = (90 * 3 + 80 * 2) / 5; // (270 + 160) / 5 = 86
      const expectedWeightedStudyHours = (4 * 3 + 2 * 2) / 5; // (12 + 4) / 5 = 3.2

      expect(payload.weighted_ct_score).toBe(expectedWeightedCT);
      expect(payload.weighted_attendance).toBe(expectedWeightedAttendance);
      expect(payload.weighted_study_hours).toBe(expectedWeightedStudyHours);
      expect(payload.total_credit).toBe(5);
    });

    it("should handle single course prediction", async () => {
      callMLService.mockResolvedValue(3.7);

      req.body = {
        studentId: "789",
        semester_no: 1,
        courses: [
          { credit: 4, ct_score: 28, attendance: 92, study_hours: 5 }
        ]
      };

      await predictSemesterGPA(req, res);

      const payload = callMLService.mock.calls[0][0];
      expect(payload.weighted_ct_score).toBe(28);
      expect(payload.weighted_attendance).toBe(92);
      expect(payload.weighted_study_hours).toBe(5);
      expect(payload.total_credit).toBe(4);
    });

    it("should handle ML service errors gracefully", async () => {
      callMLService.mockRejectedValue(new Error("ML Service Error"));

      req.body = {
        studentId: "123",
        semester_no: 1,
        courses: [
          { credit: 3, ct_score: 25, attendance: 85, study_hours: 3 }
        ]
      };

      await predictSemesterGPA(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: "ML Service Error",
        details: null
      });
    });

    it("should handle Flask API error responses", async () => {
      const flaskError = new Error("Flask Error");
      flaskError.response = {
        status: 500,
        data: { error: "Model not found" }
      };
      callMLService.mockRejectedValue(flaskError);

      req.body = {
        studentId: "123",
        semester_no: 1,
        courses: [
          { credit: 3, ct_score: 25, attendance: 85, study_hours: 3 }
        ]
      };

      await predictSemesterGPA(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: "Flask Error",
        details: { error: "Model not found" }
      });
    });

    it("should handle zero study hours gracefully", async () => {
      callMLService.mockResolvedValue(2.5);

      req.body = {
        studentId: "123",
        semester_no: 1,
        courses: [
          { credit: 3, ct_score: 20, attendance: 75 } // study_hours omitted
        ]
      };

      await predictSemesterGPA(req, res);

      const payload = callMLService.mock.calls[0][0];
      expect(payload.weighted_study_hours).toBe(0);
      expect(res.json).toHaveBeenCalledWith({ predictedGPA: 2.5 });
    });
  });
});
