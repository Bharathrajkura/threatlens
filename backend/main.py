from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import datetime
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="ThreatLens API")

# -------------------------
# CORS Configuration
# -------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# Load Trained Model
# -------------------------
model = joblib.load("model.pkl")

# -------------------------
# In-Memory Scan History
# -------------------------
scan_history = []

# -------------------------
# Request Model
# -------------------------
class URLRequest(BaseModel):
    url: str

# -------------------------
# Root Route
# -------------------------
@app.get("/")
def home():
    return {"message": "ThreatLens Backend Running Successfully"}

# -------------------------
# Feature Extraction
# -------------------------
def extract_features(url):
    url_length = len(url)
    dots = url.count(".")
    has_at = 1 if "@" in url else 0
    https = 1 if url.startswith("https") else 0

    suspicious_keywords = ["login", "verify", "secure", "account", "update"]
    suspicious_count = sum(word in url.lower() for word in suspicious_keywords)

    hyphen_count = url.count("-")
    digit_count = sum(c.isdigit() for c in url)

    features = [
        url_length,
        dots,
        has_at,
        https,
        suspicious_count,
        hyphen_count,
        digit_count
    ]

    return features, suspicious_count, suspicious_keywords


# -------------------------
# Scan Endpoint
# -------------------------
@app.post("/api/scan-url")
def scan_url(request: URLRequest):

    features, suspicious_count, keywords = extract_features(request.url)

    prediction = model.predict([features])[0]
    probability = model.predict_proba([features])[0][1]

    # Hybrid Risk Score (Research-Oriented)
    risk_score = int((probability * 0.7 + suspicious_count * 0.3 / 5) * 100)

    risk_level = "Malicious" if prediction == 1 else "Safe"

    response = {
        "url": request.url,
        "risk_level": risk_level,
        "ml_prediction": "Phishing" if prediction == 1 else "Benign",
        "confidence": float(probability),
        "risk_score": risk_score,
        "keywords": [k for k in keywords if k in request.url.lower()],
        "timestamp": datetime.datetime.now().isoformat()
    }

    # Save to scan history
    scan_history.append(response)

    return response


# -------------------------
# Scan History Endpoint
# -------------------------
@app.get("/api/history")
def get_history():
    return scan_history
