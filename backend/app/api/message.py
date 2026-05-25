from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db

from app.schemas.message import (
    MessageCreate,
    MessageResponse
)

from app.services.message_service import (
    create_message,
    create_assistant_message
)

from app.services.auth_service import (
    get_current_user
)

from app.services.llm_service import (
    generate_response
)

from app.models.user import User


router = APIRouter()


@router.post(
    "/chat/{chat_id}/message",
    response_model=MessageResponse
)
def create_new_message(
    chat_id: int,
    message: MessageCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(
        get_current_user
    )
):

    create_message(
        db=db,
        chat_id=chat_id,
        content=message.content
    )

    ai_response = generate_response(
        message.content
    )

    assistant_message = create_assistant_message(
        db=db,
        chat_id=chat_id,
        content=ai_response
    )

    return assistant_message