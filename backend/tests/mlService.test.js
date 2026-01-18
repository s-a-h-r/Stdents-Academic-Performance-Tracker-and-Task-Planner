const axios = require("axios");
const { callMLService } = require("../services/mlService");

jest.mock("axios");

describe("ML Service", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("callMLService", () => {
    it("should call Flask API with correct data", async () => {
      const mockData = {
        weighted_ct_score: 26,
        weighted_attendance: 86,
        weighted_study_hours: 3.2,
        total_credit: 5
      };

      axios.post.mockResolvedValue({
        data: { predicted_gpa: 3.7 }
      });

      const result = await callMLService(mockData);

      expect(axios.post).toHaveBeenCalledWith(
        "http://127.0.0.1:5001/predict",
        mockData
      );
      expect(result).toBe(3.7);
    });

    it("should return predicted_gpa from Flask response", async () => {
      const mockData = {
        weighted_ct_score: 25,
        weighted_attendance: 90,
        weighted_study_hours: 4,
        total_credit: 3
      };

      axios.post.mockResolvedValue({
        data: { predicted_gpa: 3.9 }
      });

      const result = await callMLService(mockData);

      expect(result).toBe(3.9);
    });

    it("should handle low GPA predictions", async () => {
      const mockData = {
        weighted_ct_score: 15,
        weighted_attendance: 60,
        weighted_study_hours: 1,
        total_credit: 2
      };

      axios.post.mockResolvedValue({
        data: { predicted_gpa: 1.5 }
      });

      const result = await callMLService(mockData);

      expect(result).toBe(1.5);
    });

    it("should handle high GPA predictions", async () => {
      const mockData = {
        weighted_ct_score: 30,
        weighted_attendance: 98,
        weighted_study_hours: 5,
        total_credit: 4
      };

      axios.post.mockResolvedValue({
        data: { predicted_gpa: 4.0 }
      });

      const result = await callMLService(mockData);

      expect(result).toBe(4.0);
    });

    it("should throw error when Flask API is unreachable", async () => {
      const mockData = {
        weighted_ct_score: 25,
        weighted_attendance: 85,
        weighted_study_hours: 3,
        total_credit: 3
      };

      axios.post.mockRejectedValue(new Error("ECONNREFUSED"));

      await expect(callMLService(mockData)).rejects.toThrow("ECONNREFUSED");
    });

    it("should throw error when Flask returns error response", async () => {
      const mockData = {
        weighted_ct_score: 25,
        weighted_attendance: 85,
        weighted_study_hours: 3,
        total_credit: 3
      };

      axios.post.mockRejectedValue(new Error("Invalid input data"));

      await expect(callMLService(mockData)).rejects.toThrow("Invalid input data");
    });
  });
});
