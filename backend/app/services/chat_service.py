from sqlalchemy.orm import Session

from app.models.chat import Chat
from app.models.user import User


def create_chat(
    db: Session,
    title: str,
    current_user: User
):

    new_chat = Chat(
        title=title,
        user_id=current_user.id
    )

    db.add(new_chat)

    db.commit()

    db.refresh(new_chat)

    return new_chat