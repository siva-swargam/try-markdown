import type { Metadata } from "next";
import Link from "next/link";
import { getEnabledTools } from "@/lib/tools-registry";

export const metadata: Metadata = {
  title: "Free Online Developer Tools — Markdown, JSON, CSV & PDF Converters",
  description:
    "Browse free online developer tools: live Markdown editor, Python Dict to JSON converter, CSV to JSON converter, and PDF to JSON converter. Fast, no sign-up required.",
  keywords: [
    "free online developer tools",
    "markdown editor",
    "csv to json converter",
    "python dict to json",
    "pdf to json converter",
    "web developer utilities",
    "json tools online",
  ],
  alternates: { canonical: "https://trymarkdown.com/tools" },
  openGraph: {
    title: "Free Online Developer Tools — TryMarkdown",
    description:
      "Convert Markdown, Python dicts, CSV files, and PDFs instantly with free online developer tools.",
    url: "https://trymarkdown.com/tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Developer Tools — TryMarkdown",
    description: "Markdown editor, Python Dict to JSON, CSV to JSON, and PDF to JSON — free and fast.",
  },
};

export default function ToolsHubPage() {
  const enabledTools = getEnabledTools();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "TryMarkdown Developer Tools",
    url: "https://trymarkdown.com/tools",
    description: "Free online developer tools for Markdown editing and JSON conversion.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: enabledTools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.name,
        url: `https://trymarkdown.com${tool.path}`,
      })),
    },
  };

  return (
    <div className="mx-auto min-h-[calc(100vh-3rem)] max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Developer Tools</h1>
      <p className="mb-10 mt-2 text-gray-500 dark:text-gray-400">
        Free tools for developers and writers. Fast, clean, and no account needed.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {enabledTools.map((tool) => (
          <Link
            key={tool.slug}
            href={tool.path}
            className="block rounded-xl border border-gray-200 bg-white/70 p-5 transition-all hover:border-purple-500 hover:bg-white dark:border-gray-800 dark:bg-gray-900/40 dark:hover:border-purple-700 dark:hover:bg-gray-900"
          >
            <div className="mb-2 text-2xl">{tool.emoji}</div>
            <div className="font-semibold text-gray-900 dark:text-gray-100">{tool.name}</div>
            <div className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">{tool.description}</div>
          </Link>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
