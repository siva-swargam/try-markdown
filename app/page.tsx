import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarkdownEditor from "@/components/tools/MarkdownEditor";
import { getToolBySlug, isToolDisabled } from "@/lib/tools-registry";

const tool = getToolBySlug("markdown");

export const metadata: Metadata = {
  title: "Free Online Markdown Editor — Live HTML Preview & Syntax Highlighting",
  description:
    "Write and preview Markdown in real time with our free online Markdown editor. Supports GitHub Flavored Markdown, code syntax highlighting, copy button, dark mode, and fullscreen preview.",
  keywords: tool?.keywords,
  alternates: { canonical: "https://trymarkdown.com/" },
  openGraph: {
    title: "Free Online Markdown Editor — Live Preview",
    description:
      "Convert Markdown to HTML in real time with syntax highlighting, dark mode, one-click copy, and fullscreen preview.",
    url: "https://trymarkdown.com/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Markdown Editor — Live Preview",
    description: "Write Markdown and see live HTML preview instantly in your browser.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "TryMarkdown — Online Markdown Editor",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: "https://trymarkdown.com/",
    description: "Convert Markdown to HTML in real time with live preview, syntax highlighting, and fullscreen view.",
    featureList: [
      "Real-time Markdown to HTML preview",
      "GitHub Flavored Markdown (tables, task lists, strikethrough)",
      "Code block syntax highlighting",
      "One-click Markdown copy",
      "Fullscreen preview mode",
      "Light and dark theme",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is this online Markdown editor free to use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, TryMarkdown is completely free, requires no account, and runs entirely inside your browser.",
        },
      },
      {
        "@type": "Question",
        name: "Does it support GitHub Flavored Markdown?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, it supports GFM features including tables, fenced code blocks with syntax highlighting, strikethrough, and task lists.",
        },
      },
    ],
  },
];

export default function HomePage() {
  if (isToolDisabled("markdown")) {
    notFound();
  }

  return (
    <>
      <MarkdownEditor />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
