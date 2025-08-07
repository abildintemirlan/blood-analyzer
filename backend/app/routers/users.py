from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from .. import models, schemas
from ..auth import get_password_hash
from ..deps import get_current_user

router = APIRouter(prefix="/api/users", tags=["users"])

@router.get("/me", response_model=schemas.UserOut)
def read_me(current = Depends(get_current_user)):
    return current

@router.put("/me", response_model=schemas.UserOut)
def update_me(update: schemas.UserUpdate, db: Session = Depends(get_db), current=Depends(get_current_user)):
    if update.full_name is not None:
        current.full_name = update.full_name
    if update.password:
        current.hashed_password = get_password_hash(update.password)
    db.add(current)
    db.commit()
    db.refresh(current)
    return current
