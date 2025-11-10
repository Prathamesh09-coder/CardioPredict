from fastapi import FastAPI, File, UploadFile, Request
from fastapi.middleware.cors import CORSMiddleware
import joblib
import pandas as pd
import numpy as np
import PyPDF2
import re
import io
import uvicorn

# ------------------------------------------------------------
# 🔧 Setup FastAPI App
# ------------------------------------------------------------
app = FastAPI(title="Heart Disease Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------------------------------------------
# 🧩 Load Trained Model and Scaler
# ------------------------------------------------------------
MODEL_PATH = "heart_disease_model.pkl"
SCALER_PATH = "scaler.pkl"

try:
    model = joblib.load(MODEL_PATH)
    scaler = joblib.load(SCALER_PATH)
    print("[✅] Model and Scaler loaded successfully!")
except Exception as e:
    print("[❌] Error loading model or scaler:", e)

# ------------------------------------------------------------
# 📋 Common Required Fields
# ------------------------------------------------------------
REQUIRED_FIELDS = [
    "age", "gender", "height", "weight",
    "ap_hi", "ap_lo", "cholesterol", "gluc",
    "smoke", "alco", "active"
]


# ------------------------------------------------------------
# 🩺 Health Check Endpoint
# ------------------------------------------------------------
@app.get("/health")
async def health_check():
    return {"status": "healthy"}


# ------------------------------------------------------------
# 🧠 Prediction Helper Function
# ------------------------------------------------------------
def predict_risk(data: dict, input_type="json"):
    """Perform prediction given a data dictionary"""
    df = pd.DataFrame([data], columns=REQUIRED_FIELDS)

    # Add dummy ID if scaler was trained with one
    if "id" in getattr(scaler, "feature_names_in_", []):
        df.insert(0, "id", 0)

    print("[DEBUG] Input DataFrame for prediction:\n", df)

    scaled = scaler.transform(df)
    prediction = int(model.predict(scaled)[0])
    confidence = 0.0

    # If model has predict_proba
    if hasattr(model, "predict_proba"):
        proba = model.predict_proba(scaled)[0]
        confidence = round(float(proba[prediction]), 2)

    return {
        "prediction": prediction,
        "type": input_type,
        "confidence": confidence,
    }


# ------------------------------------------------------------
# 📥 JSON-based Prediction (from HeartForm.jsx)
# ------------------------------------------------------------
@app.post("/predict")
async def predict_heart_disease(request: Request):
    """Handles both JSON and PDF uploads intelligently."""
    content_type = request.headers.get("content-type", "")

    # Case 1: PDF Upload
    if "multipart/form-data" in content_type:
        form = await request.form()
        file: UploadFile = form.get("report")
        if not file:
            return {"error": "No report file uploaded."}

        pdf_bytes = await file.read()
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(pdf_bytes))
        text = "\n".join([page.extract_text() for page in pdf_reader.pages if page.extract_text()])

        print("[DEBUG] Extracted text from PDF:\n", text[:500])  # preview

        # Extract key values using regex
        def extract(pattern, default=0):
            match = re.search(pattern, text, re.IGNORECASE)
            return float(match.group(1)) if match else default

        data = {
            "age": extract(r"Age:\s*(\d+)"),
            "gender": 1 if re.search(r"Male", text, re.IGNORECASE) else 2,
            "height": extract(r"Height:\s*(\d+)"),
            "weight": extract(r"Weight:\s*(\d+)"),
            "ap_hi": extract(r"Blood Pressure:\s*(\d+)"),
            "ap_lo": extract(r"Blood Pressure:\s*\d+\s*/\s*(\d+)"),
            "cholesterol": 2 if extract(r"Cholesterol:\s*(\d+)", 0) > 200 else 1,
            "gluc": 2 if extract(r"Glucose:\s*(\d+)", 0) > 100 else 1,
            "smoke": 1 if re.search(r"Smoking:\s*Yes", text, re.IGNORECASE) else 0,
            "alco": 1 if re.search(r"Alcohol:\s*Yes", text, re.IGNORECASE) else 0,
            "active": 1 if re.search(r"Active", text, re.IGNORECASE) else 0,
        }

        print("[DEBUG] Parsed data from PDF:", data)

        # Predict
        result = predict_risk(data, input_type="pdf")
        return result

    # Case 2: JSON request (manual form)
    elif "application/json" in content_type:
        try:
            raw = await request.json()
            print("[DEBUG] JSON Input:", raw)

            # Validate fields
            missing = [f for f in REQUIRED_FIELDS if f not in raw]
            if missing:
                return {"error": f"Missing fields: {', '.join(missing)}"}

            # Convert all values to float
            clean_data = {k: float(v) for k, v in raw.items()}
            result = predict_risk(clean_data, input_type="form")
            return result
        except Exception as e:
            print("[ERROR] JSON Prediction Error:", e)
            return {"error": str(e)}

    # Case 3: Unsupported type
    else:
        return {"error": "Unsupported content type. Use JSON or multipart/form-data."}


# ------------------------------------------------------------
# 🚀 Run the API
# ------------------------------------------------------------
if __name__ == "__main__":
    print("🚀 Starting Heart Disease Prediction API on port 8080...")
    uvicorn.run(app, host="0.0.0.0", port=8080)







