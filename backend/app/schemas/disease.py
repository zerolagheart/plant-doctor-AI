from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class DiseaseBase(BaseModel):
    name: str
    scientific_name: str
    affected_plants: List[str]
    severity: str
    description: str
    symptoms: List[str]
    cause: str
    treatment_organic: List[str]
    treatment_chemical: List[str]
    prevention: List[str]
    image_url: str

class DiseaseResponse(DiseaseBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True
