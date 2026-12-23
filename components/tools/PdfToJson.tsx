"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const MAX_FILE_SIZE_MB = 5;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function PdfToJson() {
  const apiUrl = process.env.NEXT_PUBLIC_PDF_TO_JSON_API_URL || "";

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "processing" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [jsonResult, setJsonResult] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  const validateAndSelectFile = useCallback((file: File | null) => {
    setStatus("idle");
    setJsonResult(null);
    setDownloadUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });

    if (!file) {
      setPdfFile(null);
      setError(null);
      return;
    }

    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setPdfFile(null);
      setError("Please upload a valid PDF file only.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setPdfFile(null);
      setError(`File is too large (${formatFileSize(file.size)}). Maximum allowed size is ${MAX_FILE_SIZE_MB} MB.`);
      return;
    }

    setPdfFile(file);
    setError(null);
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    validateAndSelectFile(event.target.files?.[0] ?? null);
    event.target.value = "";
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = "copy";
    }
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    validateAndSelectFile(event.dataTransfer?.files?.[0] ?? null);
  };

  const handleExecute = async () => {
    if (!pdfFile) {
      setError("Please select a PDF file first.");
      return;
    }

    if (pdfFile.size > MAX_FILE_SIZE_BYTES) {
      setError(`File exceeds the ${MAX_FILE_SIZE_MB} MB limit.`);
      return;
    }

    if (!apiUrl) {
      setStatus("error");
      setError("PDF to JSON API URL is not configured. Set NEXT_PUBLIC_PDF_TO_JSON_API_URL in .env.local and restart the server.");
      return;
    }

    setIsLoading(true);
    setStatus("processing");
    setError(null);
    setJsonResult(null);
    setDownloadUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });

    try {
      const formData = new FormData();
      formData.append("pdf", pdfFile);

      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `API error: ${response.status}`);
      }

      const contentType = response.headers.get("content-type") || "";

      if (contentType.includes("application/json")) {
        const data = await response.json();
        const jsonContent =
          typeof data === "object" && data !== null && "payload" in data && data.payload
            ? JSON.stringify(data.payload, null, 2)
            : JSON.stringify(data, null, 2);

        const blob = new Blob([jsonContent], { type: "application/json" });
        setJsonResult(jsonContent);
        setDownloadUrl(URL.createObjectURL(blob));
        setStatus("success");
      } else if (contentType.includes("application/octet-stream") || response.headers.get("content-disposition")) {
        const blob = await response.blob();
        setDownloadUrl(URL.createObjectURL(blob));
        setStatus("success");
      } else {
        const text = await response.text();
        try {
          const data = JSON.parse(text);
          const jsonContent = JSON.stringify(data, null, 2);
          const blob = new Blob([jsonContent], { type: "application/json" });
          setJsonResult(jsonContent);
          setDownloadUrl(URL.createObjectURL(blob));
          setStatus("success");
        } catch {
          throw new Error("Received a response from the API, but could not parse it as JSON.");
        }
      }
    } catch (err: unknown) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPdfFile(null);
    setIsLoading(false);
    setStatus("idle");
    setError(null);
    setJsonResult(null);
    setDownloadUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  };

  const copyJson = async () => {
    if (!jsonResult) return;
    await navigator.clipboard.writeText(jsonResult);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const downloadFile = () => {
    if (!downloadUrl) return;
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = pdfFile ? `${pdfFile.name.replace(/\.pdf$/i, "")}.json` : "pdf-to-json-result.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <ToolLayout
      title="PDF → JSON"
      description={`Upload a PDF file (up to ${MAX_FILE_SIZE_MB} MB) to extract structured JSON using your configured backend API.`}
    >
      <div className="grid min-h-[480px] grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-xl shadow-gray-200/50 dark:border-gray-800 dark:bg-gray-900/70 dark:shadow-black/20">
          <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">PDF Upload</h2>
            <span className="ml-auto rounded-full border border-gray-200 bg-gray-100 px-2 py-0.5 text-[10px] text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
              Max {MAX_FILE_SIZE_MB} MB
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-5 p-5">
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`flex min-h-[190px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                isDragging
                  ? "border-purple-500 bg-purple-50 dark:border-purple-400 dark:bg-purple-950/30"
                  : pdfFile
                    ? "border-emerald-500 bg-emerald-50/50 dark:border-emerald-700 dark:bg-emerald-950/20"
                    : "border-gray-300 hover:border-purple-400 dark:border-gray-700 dark:hover:border-purple-600"
              }`}
            >
              <svg className="mb-3 h-10 w-10 text-gray-400 dark:text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                {pdfFile ? pdfFile.name : "Drop your PDF here or click to browse"}
              </p>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {pdfFile ? formatFileSize(pdfFile.size) : `PDF files only (up to ${MAX_FILE_SIZE_MB} MB)`}
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                {error}
              </p>
            )}

            <div className="mt-auto flex items-center gap-2">
              <button
                type="button"
                onClick={handleExecute}
                disabled={!pdfFile || isLoading}
                className="flex-1 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isLoading ? "Processing PDF..." : "Convert to JSON"}
              </button>
              {(pdfFile || status !== "idle") && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-xl shadow-gray-200/50 dark:border-gray-800 dark:bg-gray-900/70 dark:shadow-black/20">
          <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">JSON Output</h2>
            <div className="ml-auto flex items-center gap-2">
              {status === "success" && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  Done
                </span>
              )}
              <button
                type="button"
                onClick={downloadFile}
                disabled={!downloadUrl}
                className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 transition-colors hover:border-gray-400 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:text-gray-100"
              >
                Download
              </button>
              <button
                type="button"
                onClick={copyJson}
                disabled={!jsonResult}
                className="rounded-md bg-purple-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {copied ? "Copied!" : "Copy JSON"}
              </button>
            </div>
          </div>

          <pre
            aria-label="PDF to JSON output"
            className="min-h-0 flex-1 overflow-auto whitespace-pre-wrap p-5 font-mono text-[14px] leading-6 text-gray-800 dark:text-gray-200"
          >
            {jsonResult ? (
              jsonResult
            ) : status === "success" && downloadUrl ? (
              <span className="text-emerald-700 dark:text-emerald-300">
                Conversion completed! Click Download above to save your JSON file.
              </span>
            ) : (
              <span className="text-gray-400 dark:text-gray-600">
                Upload a PDF (max {MAX_FILE_SIZE_MB} MB) and click Convert to JSON to see the output here.
              </span>
            )}
          </pre>
        </section>
      </div>

      <section className="mt-8 rounded-xl border border-gray-200 bg-white/60 p-5 dark:border-gray-800 dark:bg-gray-900/50">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">Notes</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-600 dark:text-gray-400">
          <li>Only PDF files up to <strong>{MAX_FILE_SIZE_MB} MB</strong> are accepted.</li>
          <li>Configure <code>NEXT_PUBLIC_PDF_TO_JSON_API_URL</code> in <code>.env.local</code> to point to your conversion endpoint.</li>
          <li>Supports both JSON payloads and downloadable file responses from the API.</li>
        </ul>
      </section>
    </ToolLayout>
  );
}
