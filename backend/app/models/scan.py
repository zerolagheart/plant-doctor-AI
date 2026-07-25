import datetime
from sqlalchemy import String, Float, Text, DateTime, JSON, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base

class Scan(Base):
    __tablename__ = "scans"

    id: Mapped[str] = mapped_column(String, primary_key=True, index=True)
    user_id: Mapped[str] = mapped_column(String, ForeignKey("users.id"), nullable=False)
    plant_name: Mapped[str] = mapped_column(String, nullable=False)
    disease_name: Mapped[str] = mapped_column(String, nullable=False)
    confidence: Mapped[float] = mapped_column(Float, nullable=False) # e.g. 0.945 (94.5%)
    severity: Mapped[str] = mapped_column(String, nullable=False) # Low, Moderate, High
    affected_area_percentage: Mapped[float] = mapped_column(Float, nullable=False) # e.g. 18.4%
    
    # Coordinates of detected lesion bounding boxes from OpenCV/AI
    bounding_boxes: Mapped[dict] = mapped_column(JSON, default=list) # [{x, y, width, height, label}]
    
    image_url: Mapped[str] = mapped_column(String, nullable=False)
    annotated_image_url: Mapped[str] = mapped_column(String, nullable=True)
    
    treatment_plan: Mapped[dict] = mapped_column(JSON, default=dict)
    recovery_status: Mapped[str] = mapped_column(String, default="Diagnosed") # Diagnosed, Treating, Recovered, Archived
    recovery_log: Mapped[dict] = mapped_column(JSON, default=list) # [{date, status, photo_url, notes}]
    
    notes: Mapped[str] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime.datetime] = mapped_column(
        DateTime(timezone=True), default=datetime.datetime.utcnow
    )

    user = relationship("User", back_populates="scans")
