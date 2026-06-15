import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

export async function uploadPDF(file, style, language) {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("style", style);
  formData.append("language", language);

  const response = await api.post("/summarize", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}