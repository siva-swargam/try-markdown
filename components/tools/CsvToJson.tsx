"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import ToolLayout from "@/components/ToolLayout";

type DelimiterOption = "auto" | "," | ";" | "\t" | "|";

const sampleCsv = `name,role,active,score
Alice,"Engineer, Senior",true,98
Bob,"Product Manager",false,87
Charlie,"Data Scientist",true,92`;

function detectDelimiter(input: string): string {
  const firstLine = input.split(/\r?\n/).find((line) => line.trim().length > 0) ?? "";
  const candidates = [",", ";", "\t", "|"];
  let best = ",";
  let bestCount = -1;

  for (const candidate of candidates) {
    const count = firstLine.split(candidate).length - 1;
    if (count > bestCount) {
      bestCount = count;
      best = candidate;
    }
  }

  return best;
}

function parseCsvRows(input: string, delimiter: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    const next = input[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === delimiter) {
      row.push(field);
      field = "";
    } else if (char === "\r" && next === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      i += 1;
    } else if (char === "\n" || char === "\r") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }

  if (inQuotes) {
    throw new Error("Unclosed double quote detected in CSV input.");
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim().length > 0));
}

function convertCsvToJson(
  input: string,
  delimiterOption: DelimiterOption,
  hasHeader: boolean,
  trimValues: boolean,
): { result: string; rowCount: number; columnCount: number; error: string | null } {
  if (!input.trim()) {
    return { result: "", rowCount: 0, columnCount: 0, error: null };
  }

  try {
    const delimiter = delimiterOption === "auto" ? detectDelimiter(input) : delimiterOption;
    const rawRows = parseCsvRows(input, delimiter);
    if (rawRows.length === 0) {
      return { result: "", rowCount: 0, columnCount: 0, error: null };
    }

    const rows = trimValues
      ? rawRows.map((row) => row.map((cell) => cell.trim()))
      : rawRows;

    const columnCount = Math.max(...rows.map((r) => r.length));

    if (hasHeader) {
      const headers = rows[0].map((h, index) => h || `column_${index + 1}`);
      const records = rows.slice(1).map((row) => {
        const obj: Record<string, string> = {};
        for (let i = 0; i < columnCount; i += 1) {
          const key = headers[i] ?? `column_${i + 1}`;
          obj[key] = row[i] ?? "";
        }
        return obj;
      });
      return {
        result: JSON.stringify(records, null, 2),
        rowCount: records.length,
        columnCount,
        error: null,
      };
    }

    return {
      result: JSON.stringify(rows, null, 2),
      rowCount: rows.length,
      columnCount,
      error: null,
    };
  } catch (err: unknown) {
    return {
      result: "",
      rowCount: 0,
      columnCount: 0,
      error: err instanceof Error ? err.message : "Failed to parse CSV input.",
    };
  }
}

function HighlightedJson({ value }: { value: string }) {
  const tokens: ReactNode[] = [];
  const expression = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = expression.exec(value))) {
    tokens.push(value.slice(lastIndex, match.index));
    const [token, str, colon, literal] = match;
    const color = str
      ? colon
        ? "text-sky-700 dark:text-sky-300"
        : "text-violet-700 dark:text-violet-300"
      : literal
        ? literal === "true" || literal === "false"
          ? "text-amber-700 dark:text-amber-300"
          : "text-rose-700 dark:text-rose-300"
        : "text-emerald-700 dark:text-emerald-300";
    tokens.push(
      <span key={`${match.index}-${token}`} className={color}>
        {token}
      </span>,
    );
    lastIndex = expression.lastIndex;
  }

  tokens.push(value.slice(lastIndex));
  return <>{tokens}</>;
}

export default function CsvToJson() {
  const [input, setInput] = useState(sampleCsv);
  const [delimiter, setDelimiter] = useState<DelimiterOption>("auto");
  const [hasHeader, setHasHeader] = useState(true);
  const [trimValues, setTrimValues] = useState(true);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const conversion = useMemo(
    () => convertCsvToJson(input, delimiter, hasHeader, trimValues),
    [input, delimiter, hasHeader, trimValues],
  );

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setInput(text);
    event.target.value = "";
  };

  const copyJson = async () => {
    if (!conversion.result) return;
    await navigator.clipboard.writeText(conversion.result);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const downloadJson = () => {
    if (!conversion.result) return;
    const blob = new Blob([conversion.result], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "converted.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <ToolLayout
      title="CSV → JSON"
      description="Paste CSV text or upload a .csv file to convert it into valid, formatted JSON — entirely in your browser."
    >
      <div className="mb-4 flex flex-wrap items-center gap-4 rounded-xl border border-gray-200 bg-white/70 px-4 py-3 text-sm dark:border-gray-800 dark:bg-gray-900/50">
        <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <span>Delimiter:</span>
          <select
            value={delimiter}
            onChange={(event) => setDelimiter(event.target.value as DelimiterOption)}
            className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs text-gray-800 outline-none focus:border-purple-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
          >
            <option value="auto">Auto-detect</option>
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value="\t">Tab (\t)</option>
            <option value="|">Pipe (|)</option>
          </select>
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            checked={hasHeader}
            onChange={(event) => setHasHeader(event.target.checked)}
            className="h-4 w-4 rounded border-gray-300 accent-purple-600"
          />
          First row is header
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            checked={trimValues}
            onChange={(event) => setTrimValues(event.target.checked)}
            className="h-4 w-4 rounded border-gray-300 accent-purple-600"
          />
          Trim whitespace
        </label>

        {conversion.result && (
          <span className="ml-auto rounded-full border border-gray-200 bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
            {conversion.rowCount} {conversion.rowCount === 1 ? "row" : "rows"} · {conversion.columnCount} cols
          </span>
        )}
      </div>

      <div className="grid h-[520px] grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-xl shadow-gray-200/50 focus-within:border-purple-500 dark:border-gray-800 dark:bg-gray-900/70 dark:shadow-black/20 dark:focus-within:border-purple-700">
          <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">CSV Input</h2>
            <div className="ml-auto flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,text/csv"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs text-gray-600 transition-colors hover:border-gray-400 hover:text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:text-gray-100"
              >
                Upload CSV
              </button>
              <button
                type="button"
                onClick={() => setInput("")}
                className="rounded-md border border-gray-300 px-2.5 py-1 text-xs text-gray-600 transition-colors hover:border-gray-400 hover:text-gray-900 dark:border-gray-700 dark:text-gray-400 dark:hover:border-gray-500 dark:hover:text-gray-100"
              >
                Clear
              </button>
            </div>
          </div>
          <textarea
            aria-label="CSV input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={sampleCsv}
            spellCheck={false}
            className="min-h-[270px] flex-1 resize-none bg-transparent p-5 font-mono text-[15px] leading-7 text-gray-800 outline-none placeholder:text-gray-400 dark:text-gray-200 dark:placeholder:text-gray-600"
          />
          {conversion.error && (
            <p role="alert" className="border-t border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700 dark:border-red-950 dark:bg-red-950/30 dark:text-red-300">
              {conversion.error}
            </p>
          )}
        </section>

        <section className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-xl shadow-gray-200/50 dark:border-gray-800 dark:bg-gray-900/70 dark:shadow-black/20">
          <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">JSON Output</h2>
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={downloadJson}
                disabled={!conversion.result}
                className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 transition-colors hover:border-gray-400 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:text-gray-100"
              >
                Download
              </button>
              <button
                type="button"
                onClick={copyJson}
                disabled={!conversion.result}
                className="rounded-md bg-purple-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {copied ? "Copied!" : "Copy JSON"}
              </button>
            </div>
          </div>
          <pre
            aria-label="Formatted JSON output"
            className="min-h-0 flex-1 overflow-auto whitespace-pre-wrap p-5 font-mono text-[15px] leading-7 text-gray-800 dark:text-gray-200"
          >
            {conversion.result ? (
              <HighlightedJson value={conversion.result} />
            ) : (
              <span className="text-gray-400 dark:text-gray-600">Your formatted JSON will appear here.</span>
            )}
          </pre>
        </section>
      </div>

      <section className="mt-8 rounded-xl border border-gray-200 bg-white/60 p-5 dark:border-gray-800 dark:bg-gray-900/50">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">How it works</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-600 dark:text-gray-400">
          <li>Supports quoted fields, escaped quotes, and embedded commas or newlines.</li>
          <li>Automatically detects comma, semicolon, tab, or pipe delimiters (or choose one manually).</li>
          <li>Toggle whether the first row is used as JSON object keys or kept as an array of arrays.</li>
        </ul>
      </section>
    </ToolLayout>
  );
}
