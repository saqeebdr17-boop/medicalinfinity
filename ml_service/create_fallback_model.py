"""Create and save a lightweight fallback model without importing scikit-learn.

This creates an object with `predict_proba`, `classes_` and `n_features_in_`
so `ml_service` can load it with joblib even when SciPy/sklearn are unavailable
(e.g. blocked by system policy). Intended for local testing only.
"""
import os
from pathlib import Path
import joblib
import numpy as np

MODEL_DIR = Path(__file__).resolve().parent / "models"
MODEL_DIR.mkdir(parents=True, exist_ok=True)
MODEL_PATH = MODEL_DIR / "symptom_disease_model.pkl"


class FallbackModel:
    """Minimal model-like object that mimics scikit-learn API used by the app."""

    def __init__(self):
        # fixed disease labels used for predictable test outputs
        self.classes_ = np.array(["Flu", "Pneumonia", "COVID-19", "Malaria", "Tuberculosis"])
        self.n_features_in_ = 10

    def predict_proba(self, X):
        X = np.asarray(X, dtype=float)
        # base probabilities with slight dependence on first feature for variety
        base = np.array([0.30, 0.20, 0.20, 0.20, 0.10])
        probs = np.tile(base, (len(X), 1))
        # small deterministic variation so results differ by input
        if X.size:
            influence = np.tanh(X.sum(axis=1) / (1.0 + np.abs(X).sum(axis=1)))
            probs[:, 0] = np.clip(probs[:, 0] + 0.05 * influence, 0.0, 1.0)
            probs = probs / probs.sum(axis=1, keepdims=True)
        return probs


if __name__ == "__main__":
    m = FallbackModel()
    joblib.dump(m, MODEL_PATH)
    print(f"Fallback model written to {MODEL_PATH}")
