"""Pydantic schemas for the prediction API."""
from typing import List
from pydantic import BaseModel, Field, conlist


class SymptomVector(BaseModel):
    """Input payload: a list of numerical symptom features.

    - `features` must be a non-empty list of numbers.
    """
    # pydantic v2 uses `min_length`/`max_length` instead of `min_items`/`max_items`
    features: conlist(float, min_length=1) = Field(
        ..., example=[0.1, 0.0, 1.2, 0.5], description="Numerical symptom feature vector"
    )


class Prediction(BaseModel):
    condition: str
    confidence: float = Field(..., ge=0.0, le=1.0)


class PredictionsResponse(BaseModel):
    predictions: List[Prediction]
