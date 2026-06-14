import os
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_core.documents import Document

class RAGService:
    def __init__(self):
        # We will initialize this properly once API keys are provided
        self.embeddings = GoogleGenerativeAIEmbeddings(model="models/embedding-001")
        self.llm = ChatGoogleGenerativeAI(model="gemini-pro")
        self.vector_store = Chroma(
            collection_name="documind",
            embedding_function=self.embeddings,
            persist_directory="./chroma_db"
        )
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200
        )

    def process_pdf(self, file_path: str, document_id: str):
        # Extract text from PDF
        from PyPDF2 import PdfReader
        
        reader = PdfReader(file_path)
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
            
        # Chunk text
        chunks = self.text_splitter.split_text(text)
        
        # Create documents with metadata
        docs = [
            Document(page_content=chunk, metadata={"document_id": document_id})
            for chunk in chunks
        ]
        
        # Store in Vector DB
        self.vector_store.add_documents(docs)
        
    def generate_answer(self, query: str, document_ids: list[str] = None):
        # Build filter if specific documents are selected
        search_kwargs = {"k": 4}
        if document_ids:
            search_kwargs["filter"] = {"document_id": {"$in": document_ids}}
            
        # Retrieve context
        docs = self.vector_store.similarity_search(query, **search_kwargs)
        context = "\n\n".join([doc.page_content for doc in docs])
        
        # Generate response
        prompt = f"""You are DocuMind AI, an enterprise RAG assistant.
        Answer the user's question based on the following context.
        If the context does not contain the answer, say "I don't have enough information to answer that based on the provided documents."
        
        Context:
        {context}
        
        Question:
        {query}
        """
        
        response = self.llm.invoke(prompt)
        return response.content, docs
