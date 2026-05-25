from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.user import User

from app.schemas.user import UserCreate, UserResponse
from app.schemas.auth import LoginRequest, TokenResponse

from app.services.auth_service import authenticate_user

from app.core.password import hash_password
from app.services.auth_service import get_current_user

router = APIRouter()


@router.post("/register", response_model=UserResponse)
def register_user(user: UserCreate, db: Session = Depends(get_db)):

    new_user = User(
    email=user.email,
    password_hash=hash_password(
        user.password
    )
)

    db.add(new_user)

    db.commit()

    db.refresh(new_user)

    return new_user

@router.post("/login", response_model=TokenResponse)
def login(
    user: LoginRequest,
    db: Session = Depends(get_db)
):

    token = authenticate_user(
        db=db,
        email=user.email,
        password=user.password
    )

    if not token:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    return {
        "access_token": token
    }

@router.get("/me")
def get_me(
    current_user: User = Depends(
        get_current_user
    )
):

    return {
        "id": current_user.id,
        "email": current_user.email
    }