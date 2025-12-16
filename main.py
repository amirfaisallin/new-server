from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, JSONResponse
from sqlalchemy import create_engine, Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session, relationship
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid
import hashlib
import os

# Database setup
SQLALCHEMY_DATABASE_URL = "sqlite:///./license_manager.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Database Models
class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    licenses = relationship("License", back_populates="user")

class License(Base):
    __tablename__ = "licenses"
    
    id = Column(Integer, primary_key=True, index=True)
    license_key = Column(String, unique=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    user = relationship("User", back_populates="licenses")
    is_active = Column(Boolean, default=True)
    is_blocked = Column(Boolean, default=False)
    device_limit = Column(Integer, default=0)  # 0 means unlimited
    amount = Column(String, default="0")  # Amount as string
    created_at = Column(DateTime, default=datetime.utcnow)
    activations = relationship("DeviceActivation", back_populates="license")

class DeviceActivation(Base):
    __tablename__ = "device_activations"
    
    id = Column(Integer, primary_key=True, index=True)
    license_id = Column(Integer, ForeignKey("licenses.id"))
    license = relationship("License", back_populates="activations")
    device_id = Column(String, index=True)  # Unique device identifier
    device_name = Column(String, nullable=True)
    activated_at = Column(DateTime, default=datetime.utcnow)
    last_used = Column(DateTime, default=datetime.utcnow)

# Create tables
Base.metadata.create_all(bind=engine)

# Add device_limit and amount columns if they don't exist (for existing databases)
try:
    from sqlalchemy import text
    with engine.connect() as conn:
        # Check if columns exist
        result = conn.execute(text("PRAGMA table_info(licenses)"))
        columns = [row[1] for row in result]
        if 'device_limit' not in columns:
            conn.execute(text("ALTER TABLE licenses ADD COLUMN device_limit INTEGER DEFAULT 0"))
        if 'amount' not in columns:
            conn.execute(text("ALTER TABLE licenses ADD COLUMN amount TEXT DEFAULT '0'"))
        conn.commit()
except Exception as e:
    print(f"Migration note: {e}")  # Column already exists or table doesn't exist yet

# Pydantic Models
class UserCreate(BaseModel):
    username: str
    email: str

class LicenseCreate(BaseModel):
    username: str
    license_key: Optional[str] = None
    device_limit: Optional[int] = 0  # 0 means unlimited
    amount: Optional[str] = "0"  # Amount as string

class LicenseResponse(BaseModel):
    id: int
    license_key: str
    username: str
    is_active: bool
    is_blocked: bool
    device_count: int
    device_limit: int
    amount: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class DeviceInfo(BaseModel):
    device_id: str
    device_name: Optional[str]
    activated_at: datetime
    last_used: datetime

class LicenseDetailResponse(BaseModel):
    id: int
    license_key: str
    username: str
    is_active: bool
    is_blocked: bool
    device_count: int
    device_limit: int
    devices: List[DeviceInfo]
    created_at: datetime
    
    class Config:
        from_attributes = True

class ActivateLicenseRequest(BaseModel):
    license_key: str
    device_id: str
    device_name: Optional[str] = None

# FastAPI app
app = FastAPI(title="License Management Server", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def generate_device_id(license_key: str, device_info: str) -> str:
    """Generate unique device ID based on license and device info"""
    combined = f"{license_key}_{device_info}"
    return hashlib.md5(combined.encode()).hexdigest()

# API Routes

@app.get("/")
async def root():
    """Serve login page"""
    with open("login.html", "r", encoding="utf-8") as f:
        return HTMLResponse(content=f.read())

@app.get("/admin")
async def admin_panel():
    """Serve admin panel"""
    with open("admin_panel.html", "r", encoding="utf-8") as f:
        return HTMLResponse(content=f.read())

@app.get("/verify")
async def verify_page():
    """Serve license verification page"""
    with open("verify_license.html", "r", encoding="utf-8") as f:
        return HTMLResponse(content=f.read())

@app.post("/api/users", response_model=dict)
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    """Create a new user"""
    db_user = db.query(User).filter(User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already exists")
    
    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already exists")
    
    new_user = User(username=user.username, email=user.email)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"id": new_user.id, "username": new_user.username, "email": new_user.email, "message": "User created successfully"}

@app.get("/api/users", response_model=List[dict])
def get_users(db: Session = Depends(get_db)):
    """Get all users"""
    users = db.query(User).all()
    return [{"id": u.id, "username": u.username, "email": u.email, "created_at": u.created_at.isoformat()} for u in users]

@app.post("/api/licenses", response_model=dict)
def create_license(license_data: LicenseCreate, db: Session = Depends(get_db)):
    """Create a new license for a user (auto-creates user if not exists)"""
    # Check if user exists, if not create automatically
    user = db.query(User).filter(User.username == license_data.username).first()
    if not user:
        # Auto-create user with username and a default email
        default_email = f"{license_data.username}@license.local"
        # Check if default email already exists, if yes, use a unique one
        existing_user = db.query(User).filter(User.email == default_email).first()
        if existing_user:
            default_email = f"{license_data.username}_{uuid.uuid4().hex[:8]}@license.local"
        
        user = User(username=license_data.username, email=default_email)
        db.add(user)
        db.commit()
        db.refresh(user)
    
    # Generate license key if not provided
    if not license_data.license_key or license_data.license_key.strip() == "":
        license_key = str(uuid.uuid4()).replace("-", "").upper()[:24]
    else:
        license_key = license_data.license_key.strip().upper()
    
    # Check if license key already exists
    existing = db.query(License).filter(License.license_key == license_key).first()
    if existing:
        raise HTTPException(status_code=400, detail="License key already exists")
    
    # Validate device_limit
    device_limit = license_data.device_limit if license_data.device_limit is not None else 0
    if device_limit < 0:
        raise HTTPException(status_code=400, detail="Device limit must be 0 (unlimited) or positive number")
    
    # Get amount
    amount = license_data.amount if license_data.amount else "0"
    
    new_license = License(
        license_key=license_key, 
        user_id=user.id,
        device_limit=device_limit,
        amount=amount
    )
    db.add(new_license)
    db.commit()
    db.refresh(new_license)
    return {
        "id": new_license.id,
        "license_key": new_license.license_key,
        "username": user.username,
        "is_active": new_license.is_active,
        "is_blocked": new_license.is_blocked,
        "device_limit": new_license.device_limit,
        "message": "License created successfully"
    }

@app.get("/api/licenses", response_model=List[LicenseResponse])
def get_licenses(db: Session = Depends(get_db)):
    """Get all licenses with device counts"""
    licenses = db.query(License).all()
    result = []
    for license in licenses:
        device_count = db.query(DeviceActivation).filter(DeviceActivation.license_id == license.id).count()
        # Get device_limit, default to 0 if not set (for old records)
        device_limit = getattr(license, 'device_limit', 0) or 0
        amount = getattr(license, 'amount', '0') or '0'
        result.append({
            "id": license.id,
            "license_key": license.license_key,
            "username": license.user.username,
            "is_active": license.is_active,
            "is_blocked": license.is_blocked,
            "device_count": device_count,
            "device_limit": device_limit,
            "amount": amount,
            "created_at": license.created_at
        })
    return result

@app.get("/api/licenses/{license_id}", response_model=LicenseDetailResponse)
def get_license_detail(license_id: int, db: Session = Depends(get_db)):
    """Get detailed license information with devices"""
    license = db.query(License).filter(License.id == license_id).first()
    if not license:
        raise HTTPException(status_code=404, detail="License not found")
    
    activations = db.query(DeviceActivation).filter(DeviceActivation.license_id == license.id).all()
    devices = [{
        "device_id": act.device_id,
        "device_name": act.device_name,
        "activated_at": act.activated_at,
        "last_used": act.last_used
    } for act in activations]
    
    device_limit = getattr(license, 'device_limit', 0) or 0
    
    return {
        "id": license.id,
        "license_key": license.license_key,
        "username": license.user.username,
        "is_active": license.is_active,
        "is_blocked": license.is_blocked,
        "device_count": len(devices),
        "device_limit": device_limit,
        "devices": devices,
        "created_at": license.created_at
    }

@app.put("/api/licenses/{license_id}/block", response_model=dict)
def block_license(license_id: int, db: Session = Depends(get_db)):
    """Block a license"""
    license = db.query(License).filter(License.id == license_id).first()
    if not license:
        raise HTTPException(status_code=404, detail="License not found")
    
    license.is_blocked = True
    license.is_active = False
    db.commit()
    return {"message": "License blocked successfully", "license_key": license.license_key}

@app.put("/api/licenses/{license_id}/unblock", response_model=dict)
def unblock_license(license_id: int, db: Session = Depends(get_db)):
    """Unblock a license"""
    license = db.query(License).filter(License.id == license_id).first()
    if not license:
        raise HTTPException(status_code=404, detail="License not found")
    
    license.is_blocked = False
    license.is_active = True
    db.commit()
    return {"message": "License unblocked successfully", "license_key": license.license_key}

@app.delete("/api/licenses/{license_id}", response_model=dict)
def delete_license(license_id: int, db: Session = Depends(get_db)):
    """Delete a license"""
    license = db.query(License).filter(License.id == license_id).first()
    if not license:
        raise HTTPException(status_code=404, detail="License not found")
    
    # Delete all activations first
    db.query(DeviceActivation).filter(DeviceActivation.license_id == license_id).delete()
    db.delete(license)
    db.commit()
    return {"message": "License deleted successfully"}

@app.post("/api/licenses/activate", response_model=dict)
def activate_license(activation: ActivateLicenseRequest, db: Session = Depends(get_db)):
    """Activate license on a device"""
    license = db.query(License).filter(License.license_key == activation.license_key).first()
    if not license:
        raise HTTPException(status_code=404, detail="License not found")
    
    if license.is_blocked:
        raise HTTPException(status_code=403, detail="License is blocked")
    
    if not license.is_active:
        raise HTTPException(status_code=403, detail="License is not active")
    
    # Get device limit (default to 0 for unlimited if not set)
    device_limit = getattr(license, 'device_limit', 0) or 0
    
    # Generate device ID
    device_id = generate_device_id(activation.license_key, activation.device_id)
    
    # Check if device already activated (same device_id for this license)
    existing = db.query(DeviceActivation).filter(
        DeviceActivation.license_id == license.id,
        DeviceActivation.device_id == device_id
    ).first()
    
    if existing:
        # Update last used time
        existing.last_used = datetime.utcnow()
        if activation.device_name:
            existing.device_name = activation.device_name
        db.commit()
        return {
            "message": "License already activated on this device",
            "device_id": device_id,
            "activated_at": existing.activated_at.isoformat()
        }
    
    # Check device limit before creating new activation
    current_device_count = db.query(DeviceActivation).filter(
        DeviceActivation.license_id == license.id
    ).count()
    
    # If device_limit is set (greater than 0) and current count >= limit, block the license
    if device_limit > 0 and current_device_count >= device_limit:
        # Auto-block the license
        license.is_blocked = True
        license.is_active = False
        db.commit()
        raise HTTPException(
            status_code=403, 
            detail=f"Device limit ({device_limit}) exceeded. License has been automatically blocked."
        )
    
    # Create new activation
    new_activation = DeviceActivation(
        license_id=license.id,
        device_id=device_id,
        device_name=activation.device_name
    )
    db.add(new_activation)
    db.commit()
    db.refresh(new_activation)
    
    # Check again after adding (in case limit was exactly reached)
    updated_count = db.query(DeviceActivation).filter(
        DeviceActivation.license_id == license.id
    ).count()
    
    if device_limit > 0 and updated_count > device_limit:
        # This shouldn't happen, but just in case
        license.is_blocked = True
        license.is_active = False
        db.commit()
    
    return {
        "message": "License activated successfully",
        "device_id": device_id,
        "activated_at": new_activation.activated_at.isoformat(),
        "device_count": updated_count,
        "device_limit": device_limit
    }

@app.get("/api/stats", response_model=dict)
def get_stats(db: Session = Depends(get_db)):
    """Get statistics"""
    total_users = db.query(User).count()
    total_licenses = db.query(License).count()
    active_licenses = db.query(License).filter(License.is_active == True, License.is_blocked == False).count()
    blocked_licenses = db.query(License).filter(License.is_blocked == True).count()
    total_devices = db.query(DeviceActivation).count()
    
    return {
        "total_users": total_users,
        "total_licenses": total_licenses,
        "active_licenses": active_licenses,
        "blocked_licenses": blocked_licenses,
        "total_devices": total_devices
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)

