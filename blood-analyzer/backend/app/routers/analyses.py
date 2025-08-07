import os
import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from .. import models, schemas
from ..deps import get_current_user
from ..config import settings
from ..ai.analyzer import analyze_pdf

router = APIRouter(prefix="/api/analyses", tags=["analyses"])

@router.post("/run/{upload_id}", response_model=schemas.AnalysisOut)
def run_analysis(upload_id: int, db: Session = Depends(get_db), current=Depends(get_current_user)):
    up = db.query(models.Upload).filter(models.Upload.id == upload_id, models.Upload.owner_id == current.id).first()
    if not up:
        raise HTTPException(status_code=404, detail="Upload not found")
    file_path = os.path.join(settings.FILE_STORAGE_DIR, up.filename)
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File missing on server")
    result = analyze_pdf(file_path)
    analysis = models.Analysis(
        upload_id=up.id,
        owner_id=current.id,
        summary=result["summary"],
        findings=json.dumps(result["findings"]),
    )
    db.add(analysis)
    db.commit()
    db.refresh(analysis)
    return schemas.AnalysisOut(
        id=analysis.id,
        upload_id=analysis.upload_id,
        owner_id=analysis.owner_id,
        summary=analysis.summary,
        findings=json.loads(analysis.findings),
        created_at=analysis.created_at,
        reviewed=analysis.reviewed,
    )

@router.get("/mine", response_model=list[schemas.AnalysisOut])
def my_analyses(db: Session = Depends(get_db), current=Depends(get_current_user)):
    rows = db.query(models.Analysis).filter(models.Analysis.owner_id == current.id).order_by(models.Analysis.id.desc()).all()
    out = []
    import json as _json
    for a in rows:
        out.append(schemas.AnalysisOut(
            id=a.id, upload_id=a.upload_id, owner_id=a.owner_id,
            summary=a.summary, findings=_json.loads(a.findings or '{}'),
            created_at=a.created_at, reviewed=a.reviewed))
    return out
