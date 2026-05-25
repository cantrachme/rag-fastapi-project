from fastapi import FastAPI

from app.core.config import settings

from app.api.users import router as user_router
from app.api.chat import router as chat_router
from app.api.message import router as message_router
from app.api.document import router as document_router
from app.models.chat import Chat
from app.models.message import Message
from app.models.document import Document

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION
)

app.include_router(user_router)
app.include_router(chat_router)
app.include_router(message_router)
app.include_router(document_router)

@app.get("/")
async def root():
    return {
        "message": "AI RAG Platform Backend Running"
    }