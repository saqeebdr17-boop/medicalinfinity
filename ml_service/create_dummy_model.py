"""Create and save a small scikit-learn model for local testing.

This script is for development/testing only and generates a RandomForest
classifier with 5 example conditions. It writes `symptom_disease_model.pkl`
into `ml_service/models/` so the FastAPI app can load it.
"""
from pathlib import Path
import numpy as np
from sklearn.ensemble import RandomForestClassifier
import joblib

MODEL_DIR = Path(__file__).resolve().parent / "models"
MODEL_DIR.mkdir(parents=True, exist_ok=True)
MODEL_PATH = MODEL_DIR / "symptom_disease_model.pkl"

if __name__ == "__main__":
    # Example disease labels (order will be preserved by scikit-learn)
    labels = ["Flu", "Pneumonia", "COVID-19", "Malaria", "Tuberculosis"]
    n_features = 10

    # Create synthetic training data
    rng = np.random.default_rng(42)
    X = rng.normal(size=(500, n_features))
    y = rng.choice(labels, size=500, p=[0.3, 0.2, 0.2, 0.2, 0.1])

    clf = RandomForestClassifier(n_estimators=50, random_state=42)
    clf.fit(X, y)

    joblib.dump(clf, MODEL_PATH)
    print(f"Dummy model saved to {MODEL_PATH}")
    print(f"Model exposes n_features_in_={clf.n_features_in_} and classes_={clf.classes_}")
