const { suggestFromHabits } = require("../controllers/habitsController");
const { callHabitsMLService } = require("../services/habitsMLService");

jest.mock("../services/habitsMLService");

describe("Habits Controller", () => {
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

  describe("suggestFromHabits", () => {
    it("should return 400 error if studentId is missing", async () => {
      req.body = {
        study_hours_per_day: 3,
        social_media_hours: 2,
        attendance_percentage: 80,
        sleep_hours: 7,
        exercise_frequency: 3
      };

      await suggestFromHabits(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: "studentId is required" });
    });

    it("should return 400 error if required fields have invalid values", async () => {
      req.body = {
        studentId: "123",
        study_hours_per_day: "invalid",
        social_media_hours: 2,
        attendance_percentage: 80,
        sleep_hours: 7,
        exercise_frequency: 3
      };

      await suggestFromHabits(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Invalid value for study_hours_per_day"
      });
    });

    it("should return predictions and suggestions for valid input", async () => {
      callHabitsMLService.mockResolvedValue(85);

      req.body = {
        studentId: "123",
        study_hours_per_day: 3,
        social_media_hours: 2,
        attendance_percentage: 85,
        sleep_hours: 7,
        exercise_frequency: 3
      };

      await suggestFromHabits(req, res);

      expect(res.json).toHaveBeenCalled();
      const response = res.json.mock.calls[0][0];

      expect(response.predicted_exam_score).toBe(85);
      expect(response.level).toBe("High");
      expect(Array.isArray(response.suggestions)).toBe(true);
      expect(response.suggestions.length).toBeGreaterThan(0);
    });

    it("should suggest more sleep when sleep_hours < 7", async () => {
      callHabitsMLService.mockResolvedValue(60);

      req.body = {
        studentId: "123",
        study_hours_per_day: 3,
        social_media_hours: 2,
        attendance_percentage: 85,
        sleep_hours: 5,
        exercise_frequency: 3
      };

      await suggestFromHabits(req, res);

      const response = res.json.mock.calls[0][0];
      expect(response.suggestions.some(s => s.includes("sleep"))).toBe(true);
    });

    it("should suggest study time increase when study_hours_per_day < 2", async () => {
      callHabitsMLService.mockResolvedValue(40);

      req.body = {
        studentId: "123",
        study_hours_per_day: 1,
        social_media_hours: 2,
        attendance_percentage: 85,
        sleep_hours: 7,
        exercise_frequency: 3
      };

      await suggestFromHabits(req, res);

      const response = res.json.mock.calls[0][0];
      expect(response.suggestions.some(s => s.includes("study time"))).toBe(true);
    });

    it("should suggest reducing social media when hours > 3", async () => {
      callHabitsMLService.mockResolvedValue(50);

      req.body = {
        studentId: "123",
        study_hours_per_day: 3,
        social_media_hours: 5,
        attendance_percentage: 85,
        sleep_hours: 7,
        exercise_frequency: 3
      };

      await suggestFromHabits(req, res);

      const response = res.json.mock.calls[0][0];
      expect(response.suggestions.some(s => s.includes("social media"))).toBe(true);
    });

    it("should handle ML service errors gracefully", async () => {
      callHabitsMLService.mockRejectedValue(new Error("ML Service Error"));

      req.body = {
        studentId: "123",
        study_hours_per_day: 3,
        social_media_hours: 2,
        attendance_percentage: 85,
        sleep_hours: 7,
        exercise_frequency: 3
      };

      await suggestFromHabits(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: "ML Service Error"
      });
    });

    it("should classify score < 50 as Low level", async () => {
      callHabitsMLService.mockResolvedValue(45);

      req.body = {
        studentId: "123",
        study_hours_per_day: 1,
        social_media_hours: 5,
        attendance_percentage: 50,
        sleep_hours: 5,
        exercise_frequency: 0
      };

      await suggestFromHabits(req, res);

      const response = res.json.mock.calls[0][0];
      expect(response.level).toBe("Low");
    });

    it("should classify score between 50-75 as Medium level", async () => {
      callHabitsMLService.mockResolvedValue(65);

      req.body = {
        studentId: "123",
        study_hours_per_day: 2,
        social_media_hours: 3,
        attendance_percentage: 70,
        sleep_hours: 6,
        exercise_frequency: 1
      };

      await suggestFromHabits(req, res);

      const response = res.json.mock.calls[0][0];
      expect(response.level).toBe("Medium");
    });

    it("should classify score > 75 as High level", async () => {
      callHabitsMLService.mockResolvedValue(80);

      req.body = {
        studentId: "123",
        study_hours_per_day: 4,
        social_media_hours: 1,
        attendance_percentage: 95,
        sleep_hours: 8,
        exercise_frequency: 4
      };

      await suggestFromHabits(req, res);

      const response = res.json.mock.calls[0][0];
      expect(response.level).toBe("High");
    });
  });
});
