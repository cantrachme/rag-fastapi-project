from sqlalchemy import Column, Integer, ForeignKey, String, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.database import Base


class Document(Base):
    __tablename__ = "documents"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    filename = Column(
        String,
        nullable=False
    )

    embedding_status = Column(
        String,
        default="pending"
    )

    upload_time = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    user = relationship(
    "User",
    back_populates="documents"
)