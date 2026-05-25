import os
import shutil

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import OllamaEmbeddings
from langchain_community.vectorstores import Chroma


UPLOAD_DIR = "uploaded_docs"

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)


def save_uploaded_file(file):

    file_path = os.path.join(
        UPLOAD_DIR,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )

    return file_path


def load_pdf(file_path: str):

    loader = PyPDFLoader(
        file_path
    )

    return loader.load()


def split_documents(documents):

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200
    )

    return splitter.split_documents(
        documents
    )


def get_embeddings():

    return OllamaEmbeddings(
        model="nomic-embed-text"
    )


def create_vector_store(chunks):

    return Chroma.from_documents(
        documents=chunks,
        embedding=get_embeddings(),
        persist_directory="./chroma_db"
    )


def search_documents(query: str):

    vector_store = Chroma(
        persist_directory="./chroma_db",
        embedding_function=get_embeddings()
    )

    return vector_store.similarity_search(
        query,
        k=3
    )