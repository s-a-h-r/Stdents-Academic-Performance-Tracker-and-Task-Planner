const axios = require("axios");
const { callHabitsMLService } = require("../services/habitsMLService");

jest.mock("axios");

describe("Habits ML Service", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("callHabitsMLService", () => {
    it("should call Flask API with correct habit data", async () => {
      const mockData = {
        study_hours_per_day: 3,
        social_media_hours: 2,
        attendance_percentage: 85,
        sleep_hours: 7,
        exercise_frequency: 3
      };

      axios.post.mockResolvedValue({
        data: { predicted_exam_score: 78 }
      });

      const result = await callHabitsMLService(mockData);

      expect(axios.post).toHaveBeenCalled();
      expect(result).toBe(78);
    });

    it("should return predicted exam score", async () => {
      const mockData = {
        study_hours_per_day: 4,
        social_media_hours: 1,
        attendance_percentage: 90,
        sleep_hours: 8,
        exercise_frequency: 4
      };

      axios.post.mockResolvedValue({
        data: { predicted_exam_score: 92 }
      });

      const result = await callHabitsMLService(mockData);

      expect(result).toBe(92);
    });

    it("should handle low predicted scores", async () => {
      const mockData = {
        study_hours_per_day: 1,
        social_media_hours: 6,
        attendance_percentage: 50,
        sleep_hours: 5,
        exercise_frequency: 0
      };

      axios.post.mockResolvedValue({
        data: { predicted_exam_score: 35 }
      });

      const result = await callHabitsMLService(mockData);

      expect(result).toBe(35);
    });

    it("should throw error when Flask API is unreachable", async () => {
      const mockData = {
        study_hours_per_day: 3,
        social_media_hours: 2,
        attendance_percentage: 85,
        sleep_hours: 7,
        exercise_frequency: 3
      };

      axios.post.mockRejectedValue(new Error("ECONNREFUSED"));

      await expect(callHabitsMLService(mockData)).rejects.toThrow("ECONNREFUSED");
    });

    it("should handle invalid habit parameters", async () => {
      const mockData = {
        study_hours_per_day: -1,
        social_media_hours: 2,
        attendance_percentage: 150,
        sleep_hours: 7,
        exercise_frequency: 3
      };

      axios.post.mockRejectedValue(new Error("Invalid parameters"));

      await expect(callHabitsMLService(mockData)).rejects.toThrow("Invalid parameters");
    });
  });
});
