from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.chat import (
    ChatCreate,
    ChatResponse
)

from app.services.auth_service import (
    get_current_user
)

from app.services.chat_service import (
    create_chat
)

from app.models.user import User


router = APIRouter()


@router.post(
    "/chat",
    response_model=ChatResponse
)
def create_new_chat(
    chat: ChatCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(
        get_current_user
    )
):

    return create_chat(
        db=db,
        title=chat.title,
        current_user=current_user
    )