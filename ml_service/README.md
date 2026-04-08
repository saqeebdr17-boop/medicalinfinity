# Symptom→Disease Prediction Service (FastAPI)

Lightweight FastAPI service that loads a scikit-learn model (joblib) and
exposes a `/predict` endpoint which accepts a symptom feature vector and
returns a ranked list of conditions with confidence scores.

Getting started (local):

1. Create a virtual environment and install deps
   ```bash
   python -m venv .venv
   .venv\Scripts\activate    # Windows
   pip install -r ml_service/requirements.txt
   ```

2. Add a model file or generate a dummy model:
   - If you have a trained model, place `symptom_disease_model.pkl` under `ml_service/models/`
   - To create a dummy model for testing:
     ```bash
     python ml_service/create_dummy_model.py
     ```

3. Run the API
   ```bash
   uvicorn ml_service.app.main:app --reload --port 8000
   ```

Example request:
```bash
curl -X POST "http://localhost:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{"features": [0.1, 0.2, 0.0, 1.0, 0.5, 0.0, 0.3, 0.0, 0.0, 0.2]}'
```
Response format:
```json
{
  "predictions": [
    {"condition": "Flu", "confidence": 0.95},
    {"condition": "Pneumonia", "confidence": 0.7},
    ...
  ]
}
```

Notes & best practices:
- Input vector length is validated against `model.n_features_in_` and a
  422 error is returned for mismatch.
- If the model file is missing the API returns 503 with an actionable
  message. Place `symptom_disease_model.pkl` under `ml_service/models/`.
- The code includes clear docstrings and is structured for production
  (startup model loading, CORS, typed responses, and Dockerfile).
