"""Fallback model implementation used for local testing.

This module provides `FallbackModel` so joblib-loaded instances are importable
by the FastAPI app (unpickling requires the class to be importable from the
same module path used when serializing).
"""
from __future__ import annotations

import numpy as np


class FallbackModel:
    """Minimal scikit-learn-like model for local testing.

    - exposes `classes_`, `n_features_in_` and `predict_proba(X)`
    """

    def __init__(self):
        self.classes_ = np.array(["Flu", "Pneumonia", "COVID-19", "Malaria", "Tuberculosis"])
        self.n_features_in_ = 10

    def predict_proba(self, X):
        X = np.asarray(X, dtype=float)
        base = np.array([0.30, 0.20, 0.20, 0.20, 0.10])
        probs = np.tile(base, (len(X), 1))
        if X.size:
            influence = np.tanh(X.sum(axis=1) / (1.0 + np.abs(X).sum(axis=1)))
            probs[:, 0] = np.clip(probs[:, 0] + 0.05 * influence, 0.0, 1.0)
            probs = probs / probs.sum(axis=1, keepdims=True)
        return probs
