import { useState, useRef } from "react";

export default function UploadZone({ onFileSelect }) {
  const [dragging, setDragging] = useState(false);

  const inputRef = useRef();

  function handleDrop(e) {
    e.preventDefault();

    setDragging(false);

    const file = e.dataTransfer.files[0];

    if (file?.type === "application/pdf") {
      onFileSelect(file);
    }
  }

  function handleChange(e) {
    const file = e.target.files[0];

    if (file) {
      onFileSelect(file);
    }
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current.click()}
      className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors
      ${
        dragging
          ? "border-blue-500 bg-blue-50"
          : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        onChange={handleChange}
        className="hidden"
      />

      <div className="text-5xl mb-4">📄</div>

      <p className="text-lg font-medium text-gray-700">
        Drop your PDF here
      </p>

      <p className="text-sm text-gray-400 mt-1">
        or click to browse — max 20 MB
      </p>
    </div>
  );
}