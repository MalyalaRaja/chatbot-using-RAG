import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8001",
});

// Upload PDF
export const uploadPDF = async (file) => {
  const formData = new FormData();

  formData.append("file", file);

  return API.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Ask Question
export const askQuestion = async (question) => {
  return API.post("/chat", {
    question,
  });
};