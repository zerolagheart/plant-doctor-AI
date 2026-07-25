import datetime
from sqlalchemy import String, Text, DateTime, JSON
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base

class Plant(Base):
    __tablename__ = "plants"

    id: Mapped[str] = mapped_column(String, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String, index=True, nullable=False)
    scientific_name: Mapped[str] = mapped_column(String, nullable=False)
    category: Mapped[str] = mapped_column(String, nullable=False) # Indoor, Outdoor, Vegetables, Fruits, Succulents
    description: Mapped[str] = mapped_column(Text, nullable=False)
    sunlight: Mapped[str] = mapped_column(String, nullable=False) # Full Sun, Partial Shade, Bright Indirect
    watering: Mapped[str] = mapped_column(String, nullable=False) # High, Moderate, Low
    humidity: Mapped[str] = mapped_column(String, nullable=False) # High (60%+), Medium (40-60%), Low
    care_level: Mapped[str] = mapped_column(String, nullable=False) # Easy, Intermediate, Expert
    image_url: Mapped[str] = mapped_column(String, nullable=False)
    common_diseases: Mapped[dict] = mapped_column(JSON, default=list) # list of disease ids or names
    created_at: Mapped[datetime.datetime] = mapped_column(
        DateTime(timezone=True), default=datetime.datetime.utcnow
    )
