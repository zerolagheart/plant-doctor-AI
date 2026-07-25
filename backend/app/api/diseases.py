from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List, Optional

from app.database import get_db
from app.models.disease import Disease
from app.schemas.disease import DiseaseResponse

router = APIRouter(prefix="/diseases", tags=["Disease Library"])

@router.get("", response_model=List[DiseaseResponse])
async def get_diseases(
    severity: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db)
):
    stmt = select(Disease)
    if severity and severity != "All":
        stmt = stmt.where(Disease.severity == severity)
    if search:
        stmt = stmt.where(Disease.name.ilike(f"%{search}%") | Disease.scientific_name.ilike(f"%{search}%"))

    result = await db.execute(stmt)
    diseases = result.scalars().all()
    return [DiseaseResponse.model_validate(d) for d in diseases]

@router.get("/{disease_id}", response_model=DiseaseResponse)
async def get_disease(disease_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Disease).where(Disease.id == disease_id))
    disease = result.scalars().first()
    if not disease:
        raise HTTPException(status_code=404, detail="Disease record not found")
    return DiseaseResponse.model_validate(disease)
