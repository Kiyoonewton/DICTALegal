"use client";

import { useState } from "react";
import Layout from "../../components/Layout";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleExport = () => {
    if (selectedFile) {
      router.push("/transcribing");
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h2
          className="text-3xl font-bold mb-4 font-[var(--font-manrope)]"
          style={{ color: "#3D251E" }}
        >
          Upload Audio
        </h2>
        <p
          className="mb-8 font-[var(--font-source-sans)]"
          style={{ color: "#3D251E" }}
        >
          Upload any dictation recorded on any device.
        </p>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`bg-white rounded-xl shadow-md p-12 border-2 border-dashed transition-colors ${
            isDragging ? "bg-opacity-50" : "hover:border-opacity-60"
          }`}
          style={{
            borderColor: isDragging ? "#0B132B" : "#0B132B33",
          }}
        >
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="flex flex-col items-center justify-center cursor-pointer"
          >
            <svg
              className="w-16 h-16 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              style={{ color: "#3D251E" }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p
              className="text-lg mb-2 font-[var(--font-source-sans)]"
              style={{ color: "#3D251E" }}
            >
              {selectedFile
                ? selectedFile.name
                : "Select audio file or drop here"}
            </p>
            <p
              className="text-sm font-[var(--font-source-sans)]"
              style={{ color: "#3D251E", opacity: 0.6 }}
            >
              Supported formats: MP3, WAV
            </p>
          </label>
        </div>

        {selectedFile && (
          <div className="mt-8 text-center">
            <button
              onClick={handleExport}
              className="text-white px-8 py-3 rounded-lg font-semibold transition-colors font-[var(--font-source-sans)]"
              style={{ backgroundColor: "#0B132B" }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#1a2447")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "#0B132B")
              }
            >
              Export to Word
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
