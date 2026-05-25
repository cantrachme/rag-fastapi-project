from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File
)

from sqlalchemy.orm import Session

from app.db.session import get_db

from app.models.document import Document
from app.models.user import User

from app.schemas.document import (
    DocumentResponse
)

from app.services.auth_service import (
    get_current_user
)

from app.services.document_service import (
    save_uploaded_file,
    load_pdf,
    split_documents,
    create_vector_store
)


router = APIRouter()


@router.post(
    "/upload",
    response_model=DocumentResponse
)
def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(
        get_current_user
    )
):

    file_path = save_uploaded_file(
        file
    )

    docs = load_pdf(
        file_path
    )

    chunks = split_documents(
        docs
    )

    create_vector_store(
        chunks
    )

    new_document = Document(
    filename=file.filename,
    user_id=current_user.id,
    embedding_status="completed"
)

    db.add(
        new_document
    )

    db.commit()

    db.refresh(
        new_document
    )

    return new_document