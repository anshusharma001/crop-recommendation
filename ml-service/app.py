from fastapi import FastAPI
from pydantic import BaseModel, Field
import joblib
import pandas as pd

app = FastAPI(title="Crop Recommendation ML Service")

model = joblib.load("models/crop_model.pkl")
FEATURES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]


class CropInput(BaseModel):
    N: float = Field(..., ge=0, le=200)
    P: float = Field(..., ge=0, le=200)
    K: float = Field(..., ge=0, le=300)
    temperature: float = Field(..., ge=0, le=60)
    humidity: float = Field(..., ge=0, le=100)
    ph: float = Field(..., ge=0, le=14)
    rainfall: float = Field(..., ge=0, le=500)


@app.get("/")
def health():
    return {"status": "ok"}


@app.post("/predict")
def predict(data: CropInput):
    row = pd.DataFrame([data.model_dump()])[FEATURES]
    probs = model.predict_proba(row)[0]
    top3 = sorted(zip(model.classes_, probs), key=lambda x: x[1], reverse=True)[:3]
    return {
        "recommended": top3[0][0],
        "top3": [
            {"crop": crop, "confidence": round(float(p) * 100, 2)}
            for crop, p in top3
        ],
    }