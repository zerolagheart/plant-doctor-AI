from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List, Optional

from app.database import get_db
from app.models.plant import Plant
from app.schemas.plant import PlantResponse

router = APIRouter(prefix="/plants", tags=["Plant Library"])

@router.get("", response_model=List[PlantResponse])
async def get_plants(
    category: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db)
):
    stmt = select(Plant)
    if category and category != "All":
        stmt = stmt.where(Plant.category == category)
    if search:
        stmt = stmt.where(Plant.name.ilike(f"%{search}%") | Plant.scientific_name.ilike(f"%{search}%"))

    result = await db.execute(stmt)
    plants = result.scalars().all()
    return [PlantResponse.model_validate(p) for p in plants]

@router.get("/{plant_id}", response_model=PlantResponse)
async def get_plant(plant_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Plant).where(Plant.id == plant_id))
    plant = result.scalars().first()
    if not plant:
        raise HTTPException(status_code=404, detail="Plant not found in library")
    return PlantResponse.model_validate(plant)
