import os
import shutil

from fastapi import APIRouter, UploadFile, File

from app.services.pdf_loader import load_pdf
from app.services.text_splitter import split_documents
from app.services.vectorstore import create_vector_store

router = APIRouter()

UPLOAD_FOLDER = "data"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    # ------------------------
    # Save Uploaded PDF
    # ------------------------

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    print("\n========== STEP 1 ==========")
    print("PDF Saved Successfully")

    # ------------------------
    # Load PDF
    # ------------------------

    documents = load_pdf(file_path)

    print("\n========== STEP 2 ==========")
    print("PDF Loaded Successfully")
    print(f"Total Pages : {len(documents)}")

    # ------------------------
    # Split PDF
    # ------------------------

    chunks = split_documents(documents)

    print("\n========== STEP 3 ==========")
    print(f"Total Chunks : {len(chunks)}")

    # ------------------------
    # Create Vector Store
    # ------------------------

    create_vector_store(chunks)

    print("\n========== STEP 4 ==========")
    print("Embeddings Stored in ChromaDB")

    return {
        "message": "PDF Processed Successfully",
        "filename": file.filename,
        "pages": len(documents),
        "chunks": len(chunks)
    }