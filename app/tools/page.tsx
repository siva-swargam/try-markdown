import type { Metadata } from "next";
import Link from "next/link";
import { tools } from "@/lib/tools-registry";

export const metadata: Metadata = {
  title: "All Developer Tools",
  description: "Free online developer tools: Markdown editor, Python Dict to JSON converter, and more. Fast, runs in your browser, no sign-up needed.",
  alternates: { canonical: "https://trymarkdown.com/tools" },
};

export default function ToolsHubPage() {
  return <div className="mx-auto min-h-[calc(100vh-3rem)] max-w-4xl px-4 py-12"><h1 className="text-3xl font-bold tracking-tight">Developer Tools</h1><p className="mb-10 mt-2 text-gray-500 dark:text-gray-400">Free tools that run entirely in your browser. No account needed.</p><div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{tools.map((tool) => <Link key={tool.slug} href={tool.path} className="block rounded-xl border border-gray-200 bg-white/70 p-5 transition-all hover:border-purple-500 hover:bg-white dark:border-gray-800 dark:bg-gray-900/40 dark:hover:border-purple-700 dark:hover:bg-gray-900"><div className="mb-2 text-2xl">{tool.emoji}</div><div className="font-semibold text-gray-900 dark:text-gray-100">{tool.name}</div><div className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">{tool.description}</div></Link>)}</div></div>;
}
