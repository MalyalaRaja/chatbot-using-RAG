from langchain_chroma import Chroma

from app.services.embeddings import embedding_model

PERSIST_DIRECTORY = "vectorstore"


def get_retriever():

    vector_db = Chroma(
        persist_directory=PERSIST_DIRECTORY,
        embedding_function=embedding_model
    )

    retriever = vector_db.as_retriever(
        search_type="similarity",
        search_kwargs={"k": 1}
    )

    return retriever