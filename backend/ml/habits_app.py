from flask import Flask, request, jsonify
import joblib
import numpy as np
import os

app = Flask(__name__)

# ✅ Load habits model (make path safe)
MODEL_PATH = os.path.join(os.path.dirname(__file__), "habits_model.pkl")
model = joblib.load(MODEL_PATH)

@app.route("/habits/predict", methods=["POST"])
def habits_predict():
    data = request.get_json(force=True)

    # ✅ Read features (must match training order)
    X = np.array([[
        float(data["study_hours_per_day"]),
        float(data["social_media_hours"]),
        float(data["attendance_percentage"]),
        float(data["sleep_hours"]),
        float(data["exercise_frequency"])
    ]])

    pred = model.predict(X)[0]

    return jsonify({
        "predicted_exam_score": round(float(pred), 2)
    })

if __name__ == "__main__":
    # ✅ Use a different port from your GPA flask
    app.run(host="0.0.0.0", port=5002, debug=False)
