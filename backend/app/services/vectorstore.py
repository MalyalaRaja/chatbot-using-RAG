from langchain_chroma import Chroma
from app.services.embeddings import embedding_model

# Folder where ChromaDB will be stored
PERSIST_DIRECTORY = "vectorstore"


def create_vector_store(chunks):
    """
    Creates a ChromaDB vector store
    and stores all document chunks.
    """

    vector_db = Chroma.from_documents(
        documents=chunks,
        embedding=embedding_model,
        persist_directory=PERSIST_DIRECTORY
    )

    return vector_db