import pickle
import numpy as np
from pathlib import Path

MODEL_PATH = Path(__file__).parent.parent / "models" / "model.pkl"

_pipeline = None

def load_model():
    global _pipeline
    if _pipeline is None:
        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                f"Model not found at {MODEL_PATH}. "
                "Run `python app/train.py` from the backend directory first."
            )
        with open(MODEL_PATH, "rb") as f:
            _pipeline = pickle.load(f)
    return _pipeline

def predict(features: list) -> dict:
    pipeline = load_model()
    arr = np.array(features).reshape(1, -1)
    pred = int(pipeline.predict(arr)[0])
    prob = float(pipeline.predict_proba(arr)[0][1])

    if prob > 0.65:
        risk_level = "High"
    elif prob > 0.35:
        risk_level = "Medium"
    else:
        risk_level = "Low"

    message = (
        "Diabetes likely detected. Please consult an endocrinologist."
        if pred == 1
        else "No significant indicators of diabetes detected."
    )

    return {
        "prediction": pred,
        "probability": round(prob, 4),
        "risk_level": risk_level,
        "message": message
    }
