from pydantic import BaseModel, EmailStr
from typing import Optional, Any
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = ""

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    password: Optional[str] = None

class UserOut(UserBase):
    id: int
    role: str
    created_at: datetime
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UploadOut(BaseModel):
    id: int
    filename: str
    original_name: str
    content_type: str
    created_at: datetime
    class Config:
        from_attributes = True

class AnalysisOut(BaseModel):
    id: int
    upload_id: int
    owner_id: int
    summary: str
    findings: Any
    created_at: datetime
    reviewed: bool
    class Config:
        from_attributes = True

class StatsOut(BaseModel):
    total_users: int
    total_uploads: int
    total_analyses: int
