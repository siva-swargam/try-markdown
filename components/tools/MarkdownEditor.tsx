"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import ToolLayout from "@/components/ToolLayout";

const starterMarkdown = `# Hello World

Welcome to **TryMarkdown**!

- Type some Markdown on the left
- See it render on the right
- Supports code blocks too:

\`\`\`js
console.log("Hello!");
\`\`\``;

export default function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(starterMarkdown);
  const [copied, setCopied] = useState(false);
  const [isPreviewFullscreen, setIsPreviewFullscreen] = useState(false);

  const copyMarkdown = async () => {
    if (!markdown) return;
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  useEffect(() => {
    if (!isPreviewFullscreen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPreviewFullscreen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPreviewFullscreen]);

  return <ToolLayout title="Markdown Editor" description="Write Markdown and see a polished HTML preview instantly — entirely in your browser.">
    <div className="grid min-h-[580px] grid-cols-1 gap-5 lg:grid-cols-2">
      <section className="flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-xl shadow-gray-200/50 transition-colors focus-within:border-purple-500 dark:border-gray-800 dark:bg-gray-900/70 dark:shadow-black/20 dark:focus-within:border-purple-700">
        <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Editor</h2>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={copyMarkdown}
              disabled={!markdown}
              aria-label="Copy markdown"
              title={copied ? "Copied!" : "Copy markdown"}
              className="inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-600 transition-colors hover:border-gray-400 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:text-gray-100"
            >
              {copied ? (
                <>
                  <svg className="h-3.5 w-3.5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  <span>Copy</span>
                </>
              )}
            </button>
            <span className="rounded-full border border-gray-200 bg-gray-100 px-2 py-0.5 text-[10px] text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">Markdown</span>
          </div>
        </div>
        <textarea aria-label="Markdown editor" value={markdown} onChange={(event) => setMarkdown(event.target.value)} placeholder="Type your markdown here..." spellCheck={false} className="min-h-[310px] flex-1 resize-none bg-transparent p-5 font-mono text-[15px] leading-7 text-gray-800 outline-none placeholder:text-gray-400 dark:text-gray-200 dark:placeholder:text-gray-600" />
      </section>
      <section className={isPreviewFullscreen
        ? "fixed inset-0 z-50 flex h-screen w-screen flex-col overflow-hidden bg-white dark:bg-gray-950"
        : "flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-xl shadow-gray-200/50 transition-colors dark:border-gray-800 dark:bg-gray-900/70 dark:shadow-black/20"}>
        <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Preview</h2>
          <div className="ml-auto flex items-center gap-2">
            <span className="rounded-full border border-gray-200 bg-gray-100 px-2 py-0.5 text-[10px] text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">Live HTML</span>
            <button
              type="button"
              onClick={() => setIsPreviewFullscreen((prev) => !prev)}
              aria-label={isPreviewFullscreen ? "Exit fullscreen preview" : "Enter fullscreen preview"}
              title={isPreviewFullscreen ? "Exit fullscreen (Esc)" : "Fullscreen preview"}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-gray-300 bg-white text-gray-600 transition-colors hover:border-gray-400 hover:text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:text-gray-100"
            >
              {isPreviewFullscreen ? (
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 3v3a2 2 0 0 1-2 2H3" />
                  <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
                  <path d="M3 16h3a2 2 0 0 1 2 2v3" />
                  <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
                </svg>
              ) : (
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 3h6v6" />
                  <path d="M9 21H3v-6" />
                  <path d="M21 3l-7 7" />
                  <path d="M3 21l7-7" />
                </svg>
              )}
            </button>
          </div>
        </div>
        <div className={isPreviewFullscreen
          ? "markdown-preview min-h-0 flex-1 overflow-auto p-6 leading-7 text-gray-800 md:px-12 md:py-8 dark:text-gray-200"
          : "markdown-preview min-h-[310px] flex-1 overflow-auto p-5 leading-7 text-gray-800 dark:text-gray-200"}>
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>{markdown}</ReactMarkdown>
        </div>
      </section>
    </div>
    <footer className="mt-6 flex items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-500"><span>Built with ❤️ by Siva</span><a className="rounded-md bg-yellow-300 px-3 py-1.5 font-medium text-gray-950 transition-transform hover:-translate-y-0.5" href="https://www.buymeacoffee.com/sambasivare" target="_blank" rel="noreferrer">☕ Buy me a coffee</a></footer>
  </ToolLayout>;
}
