import { useState } from "react";
import { uploadPDF } from "../api/client";

export function useSummarize() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function summarize(file, style, language) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await uploadPDF(file, style, language);
      setResult(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    summarize,
    loading,
    result,
    error,
  };
}