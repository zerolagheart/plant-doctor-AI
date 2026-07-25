import datetime
from sqlalchemy import String, Text, DateTime, JSON
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base

class Disease(Base):
    __tablename__ = "diseases"

    id: Mapped[str] = mapped_column(String, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String, index=True, nullable=False)
    scientific_name: Mapped[str] = mapped_column(String, nullable=False)
    affected_plants: Mapped[dict] = mapped_column(JSON, default=list) # List of affected plant species
    severity: Mapped[str] = mapped_column(String, nullable=False) # Low, Moderate, High, Critical
    description: Mapped[str] = mapped_column(Text, nullable=False)
    symptoms: Mapped[dict] = mapped_column(JSON, default=list) # List of bullet points
    cause: Mapped[str] = mapped_column(Text, nullable=False)
    treatment_organic: Mapped[dict] = mapped_column(JSON, default=list) # Organic treatment steps
    treatment_chemical: Mapped[dict] = mapped_column(JSON, default=list) # Chemical treatment steps
    prevention: Mapped[dict] = mapped_column(JSON, default=list) # Preventive actions
    image_url: Mapped[str] = mapped_column(String, nullable=False)
    created_at: Mapped[datetime.datetime] = mapped_column(
        DateTime(timezone=True), default=datetime.datetime.utcnow
    )
