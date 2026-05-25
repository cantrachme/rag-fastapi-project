import ollama

from app.services.document_service import (
    search_documents
)


def generate_response(prompt: str):

    results = search_documents(prompt)

    context = "\n".join(
        [doc.page_content for doc in results]
    )

    full_prompt = f"""
Use the following context to answer.

Context:
{context}

Question:
{prompt}
"""

    response = ollama.chat(
        model="llama3.2",
        messages=[
            {
                "role": "user",
                "content": full_prompt
            }
        ]
    )

    return response["message"]["content"]