import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .database import Base, engine, SessionLocal
from . import models
from .routers import auth as auth_router
from .routers import users, uploads, analyses, admin, stats
from .auth import get_password_hash

app = FastAPI(title="Blood Test PDF Analyzer API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

with SessionLocal() as db:
    admin = db.query(models.User).filter(models.User.email == settings.ADMIN_EMAIL).first()
    if not admin:
        admin = models.User(
            email=settings.ADMIN_EMAIL,
            hashed_password=get_password_hash(settings.ADMIN_PASSWORD),
            full_name="Administrator",
            role="admin",
        )
        db.add(admin)
        db.commit()

app.include_router(auth_router.router)
app.include_router(users.router)
app.include_router(uploads.router)
app.include_router(analyses.router)
app.include_router(admin.router)
app.include_router(stats.router)

@app.get("/api/health")
async def health():
    return {"status": "ok"}
