from pydantic import BaseModel, Field

class DiabetesInput(BaseModel):
    pregnancies: int = Field(..., ge=0, le=20, example=3)
    glucose: int = Field(..., ge=44, le=199, example=120)
    blood_pressure: int = Field(..., ge=24, le=122, example=70)
    skin_thickness: int = Field(..., ge=7, le=99, example=20)
    insulin: int = Field(..., ge=14, le=846, example=85)
    bmi: float = Field(..., ge=10.0, le=70.0, example=28.5)
    diabetes_pedigree_function: float = Field(..., ge=0.0, le=3.0, example=0.45)
    age: int = Field(..., ge=21, le=90, example=33)

    class Config:
        json_schema_extra = {
            "example": {
                "pregnancies": 3, "glucose": 120, "blood_pressure": 70,
                "skin_thickness": 20, "insulin": 85, "bmi": 28.5,
                "diabetes_pedigree_function": 0.45, "age": 33
            }
        }

class PredictionOutput(BaseModel):
    prediction: int
    probability: float
    risk_level: str
    message: str
