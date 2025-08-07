from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from .. import models, schemas

router = APIRouter(prefix="/api/stats", tags=["stats"]) 

@router.get("/summary", response_model=schemas.StatsOut)
def summary(db: Session = Depends(get_db)):
    total_users = db.query(models.User).count()
    total_uploads = db.query(models.Upload).count()
    total_analyses = db.query(models.Analysis).count()
    return schemas.StatsOut(total_users=total_users, total_uploads=total_uploads, total_analyses=total_analyses)
