from flask import Flask, request, jsonify
import joblib
import numpy as np
import os

app = Flask(__name__)

# ✅ Load model using absolute path (prevents FileNotFoundError)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "semester_gpa_model.pkl")

model = joblib.load(MODEL_PATH)

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        # ✅ Validate required fields
        required_keys = [
            "weighted_ct_score",
            "weighted_attendance",
            "weighted_study_hours",
            "total_credit"
        ]

        for key in required_keys:
            if key not in data:
                return jsonify({"error": f"Missing field: {key}"}), 400

        X = np.array([[
            float(data["weighted_ct_score"]),
            float(data["weighted_attendance"]),
            float(data["weighted_study_hours"]),
            float(data["total_credit"])
        ]])

        prediction = model.predict(X)[0]

        return jsonify({
            "predicted_gpa": round(float(prediction), 2)
        })

    except Exception as e:
        print("❌ ML Error:", e)
        return jsonify({"error": "Prediction failed"}), 500


if __name__ == "__main__":
    # ✅ Bind to all interfaces (prevents ECONNREFUSED issues)
    app.run(host="0.0.0.0", port=5001, debug=False)
