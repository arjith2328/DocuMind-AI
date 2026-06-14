# DocuMind AI Backend

This is the FastAPI backend for the DocuMind AI Enterprise RAG Chatbot.

## Setup Instructions

1. **Virtual Environment**
   ```bash
   python -m venv venv
   source venv/Scripts/activate  # Windows
   ```

2. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Environment Variables**
   Copy `.env.example` to `.env` and fill in your API keys.
   ```bash
   cp .env.example .env
   ```

4. **Run Infrastructure**
   Ensure Docker is running, then from the root directory:
   ```bash
   docker-compose up -d
   ```

5. **Run Server**
   ```bash
   uvicorn app.main:app --reload
   ```

## Architecture
- FastAPI for API endpoints
- LangChain / LangGraph for the RAG pipeline
- SQLAlchemy for PostgreSQL connection
- ChromaDB for Vector Embeddings
- Redis for Session Management
