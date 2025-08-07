import os
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from .. import models, schemas
from ..deps import get_current_user
from ..config import settings

router = APIRouter(prefix="/api/uploads", tags=["uploads"])

os.makedirs(settings.FILE_STORAGE_DIR, exist_ok=True)

@router.post("/pdf", response_model=schemas.UploadOut)
async def upload_pdf(file: UploadFile = File(...), db: Session = Depends(get_db), current=Depends(get_current_user)):
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=400, detail="Only PDF files are accepted")
    filename = f"u{current.id}_{file.filename}"
    file_path = os.path.join(settings.FILE_STORAGE_DIR, filename)
    with open(file_path, "wb") as f:
        f.write(await file.read())
    up = models.Upload(filename=filename, original_name=file.filename, content_type=file.content_type, owner_id=current.id)
    db.add(up)
    db.commit()
    db.refresh(up)
    return up
