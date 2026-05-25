# AI RAG Platform

An end-to-end Retrieval-Augmented Generation (RAG) platform designed for intelligent document understanding and contextual AI interactions.

This system enables users to upload PDF documents, generate vector embeddings, retrieve relevant contextual information, and interact through a conversational interface powered by Large Language Models (LLMs).

The application combines document retrieval, semantic search, authentication, persistent chat history, and AI-assisted responses into a unified full-stack architecture.

---

## Features

### Authentication & User Management

* JWT-based authentication
* Secure login system
* Protected API endpoints
* Session-based user workflow

### Conversational AI System

* Create and manage multiple chat sessions
* Persistent chat history
* AI-generated responses
* Context-aware conversations

### Retrieval-Augmented Generation (RAG)

* PDF document upload
* Document parsing and chunking
* Embedding generation
* Vector database integration
* Context retrieval pipeline
* Retrieval-enhanced responses

### AI Integration

* Local LLM execution using Ollama
* Llama model integration
* Context-aware response generation

### Frontend

* Modern dashboard interface
* Chat-based interaction workflow
* Sidebar chat navigation
* Real-time message updates
* PDF upload interface

### Backend

* FastAPI REST APIs
* PostgreSQL database
* SQLAlchemy ORM
* Alembic migrations
* Modular service architecture

---

## Architecture

```text
                    ┌─────────────────┐
                    │    Frontend     │
                    │ Next.js + TS    │
                    └────────┬────────┘
                             │
                             │ HTTP/API
                             │
                    ┌────────▼────────┐
                    │     FastAPI     │
                    │ Authentication  │
                    │ Chat APIs       │
                    │ Message APIs    │
                    │ RAG Pipeline    │
                    └────────┬────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
          │                  │                  │
┌─────────▼───────┐ ┌────────▼────────┐ ┌──────▼───────┐
│ PostgreSQL      │ │ Ollama LLM      │ │ ChromaDB     │
│ Users/Chats     │ │ llama3.2        │ │ Embeddings   │
│ Messages        │ │ Local inference │ │ Vector Store │
└─────────────────┘ └─────────────────┘ └──────────────┘
```

---

## Technology Stack

### Frontend

* Next.js
* TypeScript
* Tailwind CSS
* Axios

### Backend

* FastAPI
* Python
* SQLAlchemy
* Alembic

### Database & Storage

* PostgreSQL
* ChromaDB

### AI / Machine Learning

* Ollama
* Llama 3.2
* LangChain
* Embeddings
* Retrieval-Augmented Generation (RAG)

---

## Project Structure

```text
rag-fastapi-project/

├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── lib/
│   │   ├── components/
│   │   └── types/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── db/
│   │   └── rag/
│   │
│   ├── alembic/
│   └── requirements.txt
```

---

## Local Setup

### Clone repository

```bash
git clone https://github.com/cantrachme/rag-fastapi-project.git

cd rag-fastapi-project
```

### Backend setup

```bash
cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

### Frontend setup

```bash
cd frontend

npm install

npm run dev
```

### Start Ollama

```bash
ollama run llama3.2
```

---

## Future Improvements

* Cloud LLM integration
* Streaming responses
* Deployment pipeline
* Docker containerization
* Markdown rendering
* Mobile responsive design
* Advanced document retrieval strategies
* Conversation memory optimization

---
