from langchain_google_genai import ChatGoogleGenerativeAI

from app.core.config import GOOGLE_API_KEY
from app.services.retriever import get_retriever


# Gemini Model
llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    google_api_key=GOOGLE_API_KEY,
    temperature=0
)


def ask_question(question: str):

    print("=" * 60)
    print("STEP 1 : Loading Retriever")

    retriever = get_retriever()

    print("Retriever Loaded")

    docs = retriever.invoke(question)

    print("Retrieved Documents :", len(docs))

    context = "\n\n".join(
        doc.page_content for doc in docs
    )

    prompt = f"""
You are an AI Assistant.

Answer ONLY from the given context.

If the answer is not available,
reply:

I couldn't find the answer in the uploaded PDF.

Context:
{context}

Question:
{question}

Answer:
"""

    print("Calling Gemini...")

    response = llm.invoke(prompt)

    print("Gemini Finished")

    return response.content