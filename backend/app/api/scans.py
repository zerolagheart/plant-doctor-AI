from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc
import uuid
import os
from typing import List, Optional
from datetime import datetime

from app.database import get_db
from app.models.scan import Scan
from app.models.user import User
from app.schemas.scan import ScanResponse, RecoveryUpdate
from app.services.auth_service import get_current_user
from app.services.image_processor import ImageProcessor
from app.services.ai_inference import ai_service
from app.config import settings

router = APIRouter(prefix="/scans", tags=["AI Scan & Diagnosis"])

@router.post("/analyze", response_model=ScanResponse)
async def analyze_plant_photo(
    file: UploadFile = File(...),
    notes: Optional[str] = Form(None),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Accepts plant leaf image upload (Camera photo or file upload).
    Executes OpenCV lesion segmentation and PyTorch AI classification.
    Returns structured diagnosis result, confidence rating, lesion bounding boxes, and treatment plan.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Uploaded file must be an image format (JPEG/PNG)")

    contents = await file.read()
    if len(contents) == 0:
        raise HTTPException(status_code=400, detail="Empty image payload received")

    # Generate unique filenames
    file_id = uuid.uuid4().hex[:12]
    filename = f"scan_{file_id}.jpg"
    annotated_filename = f"scan_{file_id}_annotated.jpg"

    file_path = os.path.join(settings.UPLOAD_DIR, filename)
    annotated_file_path = os.path.join(settings.UPLOAD_DIR, annotated_filename)

    # 1. OpenCV Processing (Lesion extraction, pixel percentage, bounding boxes)
    _, affected_area, bounding_boxes, annotated_bytes = ImageProcessor.process_leaf_image(contents)

    # Save original & annotated images to disk
    with open(file_path, "wb") as f:
        f.write(contents)
    with open(annotated_file_path, "wb") as f:
        f.write(annotated_bytes)

    image_url = f"/static/uploads/{filename}"
    annotated_image_url = f"/static/uploads/{annotated_filename}"

    # 2. PyTorch Neural Net Inference (Disease classification & treatment advice generation)
    ai_result = ai_service.predict(contents)

    scan_id = f"scn_{file_id}"
    scan_record = Scan(
        id=scan_id,
        user_id=current_user.id,
        plant_name=ai_result["plant_name"],
        disease_name=ai_result["disease_name"],
        confidence=ai_result["confidence"],
        severity=ai_result["severity"],
        affected_area_percentage=affected_area,
        bounding_boxes=bounding_boxes,
        image_url=image_url,
        annotated_image_url=annotated_image_url,
        treatment_plan=ai_result["treatment_plan"],
        recovery_status="Diagnosed",
        recovery_log=[
            {
                "date": datetime.utcnow().strftime("%Y-%m-%d"),
                "status": "Diagnosed",
                "photo_url": image_url,
                "notes": "Initial AI diagnosis generated. Treatment plan initiated."
            }
        ],
        notes=notes or "Leaf scan submitted via Plant Doctor AI."
    )

    db.add(scan_record)
    await db.commit()
    await db.refresh(scan_record)

    return ScanResponse.model_validate(scan_record)

@router.get("", response_model=List[ScanResponse])
async def get_scans(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Scan)
        .where(Scan.user_id == current_user.id)
        .order_by(desc(Scan.created_at))
    )
    scans = result.scalars().all()
    return [ScanResponse.model_validate(s) for s in scans]

@router.get("/{scan_id}", response_model=ScanResponse)
async def get_scan_by_id(
    scan_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(select(Scan).where(Scan.id == scan_id))
    scan = result.scalars().first()
    if not scan:
        raise HTTPException(status_code=404, detail="Scan record not found")
    return ScanResponse.model_validate(scan)

@router.put("/{scan_id}/recovery", response_model=ScanResponse)
async def update_recovery_log(
    scan_id: str,
    recovery_in: RecoveryUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(select(Scan).where(Scan.id == scan_id))
    scan = result.scalars().first()
    if not scan:
        raise HTTPException(status_code=404, detail="Scan record not found")

    scan.recovery_status = recovery_in.recovery_status
    new_log_entry = {
        "date": datetime.utcnow().strftime("%Y-%m-%d"),
        "status": recovery_in.recovery_status,
        "photo_url": recovery_in.photo_url or scan.image_url,
        "notes": recovery_in.notes
    }
    
    # Append to JSON list
    log_list = list(scan.recovery_log or [])
    log_list.append(new_log_entry)
    scan.recovery_log = log_list

    await db.commit()
    await db.refresh(scan)
    return ScanResponse.model_validate(scan)
