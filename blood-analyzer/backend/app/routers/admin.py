from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from .. import models, schemas
from ..deps import get_current_admin

router = APIRouter(prefix="/api/admin", tags=["admin"]) 

@router.get("/users", response_model=list[schemas.UserOut])
def list_users(db: Session = Depends(get_db), admin=Depends(get_current_admin)):
    users = db.query(models.User).order_by(models.User.id.desc()).all()
    return users

@router.get("/analyses", response_model=list[schemas.AnalysisOut])
def list_analyses(db: Session = Depends(get_db), admin=Depends(get_current_admin)):
    rows = db.query(models.Analysis).order_by(models.Analysis.id.desc()).all()
    import json
    return [
        schemas.AnalysisOut(
            id=a.id, upload_id=a.upload_id, owner_id=a.owner_id,
            summary=a.summary, findings=json.loads(a.findings or '{}'),
            created_at=a.created_at, reviewed=a.reviewed
        ) for a in rows
    ]
