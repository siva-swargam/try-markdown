"use client";

import { useMemo, useState, type ReactNode } from "react";
import ToolLayout from "@/components/ToolLayout";

function pythonDictToJson(input: string): { result: string; error: string | null } {
  if (!input.trim()) return { result: "", error: null };
  try {
    const output = input.replace(/'/g, '"').replace(/\bTrue\b/g, "true").replace(/\bFalse\b/g, "false").replace(/\bNone\b/g, "null").replace(/,\s*([}\]])/g, "$1");
    return { result: JSON.stringify(JSON.parse(output), null, 2), error: null };
  } catch (error: unknown) {
    return { result: "", error: error instanceof Error ? error.message : "Invalid input" };
  }
}

const example = "{'name': 'Alice', 'active': True, 'score': None, 'tags': ['dev', 'python']}";

function HighlightedJson({ value }: { value: string }) {
  const tokens: ReactNode[] = [];
  const expression = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = expression.exec(value))) {
    tokens.push(value.slice(lastIndex, match.index));
    const [token, string, colon, literal] = match;
    const color = string ? (colon ? "text-sky-700 dark:text-sky-300" : "text-violet-700 dark:text-violet-300") : literal ? (literal === "true" || literal === "false" ? "text-amber-700 dark:text-amber-300" : "text-rose-700 dark:text-rose-300") : "text-emerald-700 dark:text-emerald-300";
    tokens.push(<span key={`${match.index}-${token}`} className={color}>{token}</span>);
    lastIndex = expression.lastIndex;
  }

  tokens.push(value.slice(lastIndex));
  return <>{tokens}</>;
}

export default function PythonDictToJson() {
  const [input, setInput] = useState(example);
  const [copied, setCopied] = useState(false);
  const conversion = useMemo(() => pythonDictToJson(input), [input]);
  const copy = async () => {
    if (!conversion.result) return;
    await navigator.clipboard.writeText(conversion.result);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return <ToolLayout title="Python Dict → JSON" description="Paste a Python dict below. Converts single quotes, True/False/None, and trailing commas automatically.">
    <div className="grid h-[520px] grid-cols-1 gap-5 lg:grid-cols-2">
      <section className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-xl shadow-gray-200/50 focus-within:border-purple-500 dark:border-gray-800 dark:bg-gray-900/70 dark:shadow-black/20 dark:focus-within:border-purple-700">
        <div className="flex items-center border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900"><h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Python Dict</h2><button type="button" onClick={() => setInput("")} className="ml-auto rounded-md border border-gray-300 px-2.5 py-1 text-xs text-gray-600 transition-colors hover:border-gray-400 hover:text-gray-900 dark:border-gray-700 dark:text-gray-400 dark:hover:border-gray-500 dark:hover:text-gray-100">Clear</button></div>
        <textarea aria-label="Python dictionary input" value={input} onChange={(event) => setInput(event.target.value)} placeholder={example} spellCheck={false} className="min-h-[270px] flex-1 resize-none bg-transparent p-5 font-mono text-[15px] leading-7 text-gray-800 outline-none placeholder:text-gray-400 dark:text-gray-200 dark:placeholder:text-gray-600" />
        {conversion.error && <p role="alert" className="border-t border-red-950 bg-red-950/30 px-5 py-3 text-sm text-red-300">{conversion.error}</p>}
      </section>
      <section className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-xl shadow-gray-200/50 dark:border-gray-800 dark:bg-gray-900/70 dark:shadow-black/20">
        <div className="flex items-center border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900"><h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">JSON Output</h2><button type="button" onClick={copy} disabled={!conversion.result} className="ml-auto rounded-md bg-purple-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40">{copied ? "Copied!" : "Copy JSON"}</button></div>
        <pre aria-label="Formatted JSON output" className="min-h-0 flex-1 overflow-auto whitespace-pre-wrap p-5 font-mono text-[15px] leading-7 text-gray-800 dark:text-gray-200">{conversion.result ? <HighlightedJson value={conversion.result} /> : <span className="text-gray-400 dark:text-gray-600">Your formatted JSON will appear here.</span>}</pre>
      </section>
    </div>
    <section className="mt-8 rounded-xl border border-gray-200 bg-white/60 p-5 dark:border-gray-800 dark:bg-gray-900/50"><h2 className="font-semibold text-gray-900 dark:text-gray-100">How it works</h2><ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-600 dark:text-gray-400"><li>Changes Python single-quoted strings to JSON double-quoted strings.</li><li>Maps <code>True</code>, <code>False</code>, and <code>None</code> to JSON values.</li><li>Removes trailing commas, then validates and formats the result.</li></ul></section>
  </ToolLayout>;
}
