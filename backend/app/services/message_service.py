from sqlalchemy.orm import Session

from app.models.message import Message


def create_message(
    db: Session,
    chat_id: int,
    content: str,
    role: str = "user"
):

    new_message = Message(
        chat_id=chat_id,
        content=content,
        role=role
    )

    db.add(new_message)

    db.commit()

    db.refresh(new_message)

    return new_message


def create_assistant_message(
    db: Session,
    chat_id: int,
    content: str
):

    return create_message(
        db=db,
        chat_id=chat_id,
        content=content,
        role="assistant"
    )