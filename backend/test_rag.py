from app.services.document_service import (
    load_pdf,
    split_documents,
    create_vector_store,
    search_documents
)

documents = load_pdf("/Users/rachit/Downloads/Projects/rag-fastapi-project/backend/sample.pdf")

chunks = split_documents(documents)

create_vector_store(chunks)

results = search_documents(
    "What is PPE?"
)

for doc in results:
    print(doc.page_content)
    print("=" * 50)