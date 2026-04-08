"""FastAPI application that exposes a /predict endpoint for symptom→disease mapping.

- Loads a scikit-learn model saved with joblib at startup
- Validates input vector length against model.n_features_in_
- Returns a ranked list of conditions with confidence scores
"""
import logging
from typing import List

import numpy as np
from fastapi import FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .model_loader import get_model
from .schemas import SymptomVector, PredictionsResponse


logger = logging.getLogger("uvicorn.error")

app = FastAPI(
    title="Symptom→Disease Prediction API",
    version="0.1.0",
    description="Accepts a numerical symptom vector and returns ranked disease predictions with confidence scores.",
)

# Allow CORS from typical local front-end origins; change for production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup_event():
    """Attempt to load model during application startup. Failure is logged and
    endpoints will return a 503 until a valid model file is available.
    """
    try:
        get_model().load()
        logger.info("Model loaded successfully at startup.")
    except Exception as exc:  # pragma: no cover - environment dependent
        logger.warning("Model not available at startup: %s", exc)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """Return a clean 422 JSON for invalid input payloads."""
    return JSONResponse(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, content={"detail": exc.errors()})


@app.get("/health")
async def health():
    """Health endpoint reporting whether model is loaded."""
    model = get_model()
    return {"status": "ok", "model_loaded": model.is_loaded}


@app.post("/predict", response_model=PredictionsResponse)
async def predict(payload: SymptomVector):
    """Predict endpoint.

    - Validates the input vector length against the loaded model
    - Uses scikit-learn's predict_proba to obtain class probabilities
    - Returns a sorted list of predictions (highest confidence first)
    """
    model = get_model()
    if not model.is_loaded:
        raise HTTPException(status_code=503, detail="Model not loaded. Place 'symptom_disease_model.pkl' in the models/ folder and restart the service.")

    expected_len = model.n_features_in
    input_len = len(payload.features)
    if input_len != expected_len:
        raise HTTPException(
            status_code=422,
            detail=f"Invalid input length: expected {expected_len} features but received {input_len}.",
        )

    # Convert to 2D array for scikit-learn
    x = np.asarray(payload.features, dtype=float).reshape(1, -1)

    probs = model.predict_proba(x)[0]
    classes = model.classes_

    # Pair, sort, and format the response
    paired = sorted(zip(classes, probs), key=lambda t: t[1], reverse=True)
    predictions = [{"condition": str(c), "confidence": round(float(p), 2)} for c, p in paired]

    return {"predictions": predictions}
