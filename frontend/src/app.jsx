import { useState } from "react";
import UploadZone from "./components/UploadZone";
import SummaryCard from "./components/SummaryCard";
import LoadingSpinner from "./components/LoadingSpinner";
import { useSummarize } from "./hooks/useSummarize";

const STYLES = ["concise", "detailed", "bullets"];

const LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "German",
  "Hindi",
  "Tamil",
];

export default function App() {
  const [file, setFile] = useState(null);
  const [style, setStyle] = useState("concise");
  const [language, setLanguage] = useState("English");

  const {
    summarize,
    loading,
    result,
    error,
  } = useSummarize();

  function handleFileSelect(file) {
    setFile(file);
  }

  function handleSubmit() {
    if (!file) return;

    summarize(file, style, language);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-6">

        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            PDF Summarizer
          </h1>

          <p className="text-gray-500 mt-2">
            Upload any PDF and get an AI summary
          </p>
        </div>

        <UploadZone onFileSelect={handleFileSelect} />

        {file && (
          <p className="text-center text-sm text-gray-600">
            Selected:
            <span className="font-medium">
              {" "}
              {file.name}
            </span>
          </p>
        )}

        <div className="grid grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-medium mb-2">
              Style
            </label>

            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            >
              {STYLES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Language
            </label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            >
              {LANGUAGES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

        </div>

        <button
          onClick={handleSubmit}
          disabled={!file || loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium"
        >
          {loading ? "Summarizing..." : "Summarize PDF"}
        </button>

        {loading && <LoadingSpinner />}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">
            {error}
          </div>
        )}

        {result && (
          <SummaryCard result={result} />
        )}

      </div>
    </div>
  );
}