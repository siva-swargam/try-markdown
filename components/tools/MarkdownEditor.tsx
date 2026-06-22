"use client";

import { useState } from "react";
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

  return <ToolLayout title="Markdown Editor" description="Write Markdown and see a polished HTML preview instantly — entirely in your browser.">
    <div className="grid min-h-[580px] grid-cols-1 gap-5 lg:grid-cols-2">
      <section className="flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-xl shadow-gray-200/50 transition-colors focus-within:border-purple-500 dark:border-gray-800 dark:bg-gray-900/70 dark:shadow-black/20 dark:focus-within:border-purple-700">
        <div className="flex items-center border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900"><h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Editor</h2><span className="ml-auto rounded-full border border-gray-200 bg-gray-100 px-2 py-0.5 text-[10px] text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">Markdown</span></div>
        <textarea aria-label="Markdown editor" value={markdown} onChange={(event) => setMarkdown(event.target.value)} placeholder="Type your markdown here..." spellCheck={false} className="min-h-[310px] flex-1 resize-none bg-transparent p-5 font-mono text-[15px] leading-7 text-gray-800 outline-none placeholder:text-gray-400 dark:text-gray-200 dark:placeholder:text-gray-600" />
      </section>
      <section className="flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-xl shadow-gray-200/50 transition-colors dark:border-gray-800 dark:bg-gray-900/70 dark:shadow-black/20">
        <div className="flex items-center border-b border-gray-200 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900"><h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Preview</h2><span className="ml-auto rounded-full border border-gray-200 bg-gray-100 px-2 py-0.5 text-[10px] text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">Live HTML</span></div>
        <div className="markdown-preview min-h-[310px] flex-1 overflow-auto p-5 leading-7 text-gray-800 dark:text-gray-200"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>{markdown}</ReactMarkdown></div>
      </section>
    </div>
    <footer className="mt-6 flex items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-500"><span>Built with ❤️ by Siva</span><a className="rounded-md bg-yellow-300 px-3 py-1.5 font-medium text-gray-950 transition-transform hover:-translate-y-0.5" href="https://www.buymeacoffee.com/sambasivare" target="_blank" rel="noreferrer">☕ Buy me a coffee</a></footer>
  </ToolLayout>;
}
