import { useNavigate } from "@tanstack/react-router";
import { Upload } from "lucide-react";
import { useRef, useState } from "react";

export function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFile = (f: File) => {
    if (f.name.endsWith(".csv")) setFile(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFile(dropped);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0f1419] to-[#0a0e1a] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-3">
            Upload Network Traffic Data
          </h1>
          <p className="text-gray-400">
            Upload your CSV file for anomaly detection analysis
          </p>
        </div>

        <label
          data-ocid="upload.dropzone"
          htmlFor="csv-upload"
          className={`block border-2 border-dashed rounded-xl p-16 text-center cursor-pointer bg-[#1a1f2e] transition-colors ${
            isDragging
              ? "border-blue-500"
              : "border-gray-600 hover:border-blue-500"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <Upload className="w-16 h-16 text-gray-500 mb-4 mx-auto" />
          <p className="text-white text-xl">
            {file ? file.name : "Drag & drop your CSV file here"}
          </p>
          <p className="text-gray-400 mt-2">or click to browse</p>
          <p className="text-gray-500 text-sm mt-4">
            Supported format: .csv files only
          </p>
        </label>

        <input
          ref={fileInputRef}
          id="csv-upload"
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.[0]) handleFile(e.target.files[0]);
          }}
        />

        <div className="text-center mt-8">
          <button
            type="button"
            data-ocid="upload.submit_button"
            onClick={() => {
              if (file) navigate({ to: "/results" });
            }}
            disabled={!file}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Analyze Traffic
          </button>
        </div>
      </div>
    </div>
  );
}
