from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class PlantBase(BaseModel):
    name: str
    scientific_name: str
    category: str
    description: str
    sunlight: str
    watering: str
    humidity: str
    care_level: str
    image_url: str
    common_diseases: List[str] = []

class PlantResponse(PlantBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True
