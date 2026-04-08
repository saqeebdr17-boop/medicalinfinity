"""Model loader and wrapper for the symptom→disease model.

This module provides a small, thread-safe wrapper around a scikit-learn
estimator saved with joblib. It exposes a singleton `get_model()` that
the FastAPI application imports and uses to make predictions.
"""
from pathlib import Path
from typing import Optional
import threading

import joblib


# Path where the pre-trained model should live (relative to this file)
MODEL_PATH = Path(__file__).resolve().parents[1] / "models" / "symptom_disease_model.pkl"


class ModelWrapper:
    """Light wrapper around a scikit-learn estimator loaded with joblib.

    - load(): loads the model from disk (raises FileNotFoundError if missing)
    - is_loaded: returns whether a model is loaded
    - predict_proba(X): forwards to the underlying estimator
    - classes_: returns class labels from the estimator
    - n_features_in: returns expected input length (n_features_in_)
    """

    def __init__(self, path: Path = MODEL_PATH):
        self._path = Path(path)
        self._model = None
        self._lock = threading.Lock()

    def load(self) -> "ModelWrapper":
        """Load the model from disk. Safe to call multiple times."""
        with self._lock:
            if self._model is None:
                if not self._path.exists():
                    raise FileNotFoundError(f"Model file not found at {self._path}")
                self._model = joblib.load(self._path)
        return self

    @property
    def is_loaded(self) -> bool:
        return self._model is not None

    def predict_proba(self, X):
        if not self.is_loaded:
            raise RuntimeError("Model not loaded")
        return self._model.predict_proba(X)

    @property
    def classes_(self):
        if not self.is_loaded:
            raise RuntimeError("Model not loaded")
        return self._model.classes_

    @property
    def n_features_in(self) -> int:
        """Return the expected input vector length (n_features_in_).

        Raises RuntimeError if the attribute is not available.
        """
        if not self.is_loaded:
            raise RuntimeError("Model not loaded")
        val = getattr(self._model, "n_features_in_", None)
        if val is None:
            raise RuntimeError("Loaded estimator does not expose 'n_features_in_'")
        return int(val)


# module-level singleton used by the FastAPI app
_model_wrapper = ModelWrapper()


def get_model() -> ModelWrapper:
    """Return the global ModelWrapper singleton."""
    return _model_wrapper
