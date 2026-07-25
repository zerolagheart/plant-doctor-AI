from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime

class BoundingBox(BaseModel):
    x: float
    y: float
    width: float
    height: float
    label: str

class TreatmentPlan(BaseModel):
    immediate_actions: List[str]
    organic_remedy: str
    chemical_option: str
    watering_adjustment: str
    preventive_care: List[str]

class RecoveryLogEntry(BaseModel):
    date: str
    status: str
    photo_url: Optional[str] = None
    notes: str

class ScanResponse(BaseModel):
    id: str
    user_id: str
    plant_name: str
    disease_name: str
    confidence: float
    severity: str
    affected_area_percentage: float
    bounding_boxes: List[Dict[str, Any]]
    image_url: str
    annotated_image_url: Optional[str] = None
    treatment_plan: Dict[str, Any]
    recovery_status: str
    recovery_log: List[Dict[str, Any]]
    notes: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class RecoveryUpdate(BaseModel):
    recovery_status: str
    notes: str
    photo_url: Optional[str] = None
