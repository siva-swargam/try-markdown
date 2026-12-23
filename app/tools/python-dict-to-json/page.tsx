import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PythonDictToJson from "@/components/tools/PythonDictToJson";
import { getToolBySlug, isToolDisabled } from "@/lib/tools-registry";

const tool = getToolBySlug("python-dict-to-json");

export const metadata: Metadata = {
  title: "Python Dict to JSON Converter — Free Online Tool",
  description:
    "Convert Python dictionary syntax to valid, formatted JSON instantly. Automatically fixes single quotes, True/False/None values, trailing commas, and nested dicts right in your browser.",
  keywords: tool?.keywords,
  alternates: { canonical: "https://trymarkdown.com/tools/python-dict-to-json" },
  openGraph: {
    title: "Python Dict to JSON Converter — Free Online Tool",
    description:
      "Convert Python dicts to valid JSON in one click. Handles single quotes, True/False/None, and trailing commas.",
    url: "https://trymarkdown.com/tools/python-dict-to-json",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Python Dict to JSON Converter — Free Online",
    description: "Convert Python dictionary syntax to valid, pretty-printed JSON instantly.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Python Dict to JSON Converter",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: "https://trymarkdown.com/tools/python-dict-to-json",
    description: "Convert Python dictionary syntax to valid JSON instantly in your browser.",
    featureList: [
      "Converts single quotes to double quotes",
      "Maps Python True, False, and None to JSON literals",
      "Removes trailing commas",
      "Syntax-highlighted, pretty-printed JSON output",
      "One-click copy JSON",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I convert a Python dict string to JSON online?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Paste your Python dictionary into the input pane. The tool automatically converts single quotes, True/False/None, and trailing commas into valid, formatted JSON.",
        },
      },
    ],
  },
];

export default function PythonDictToJsonPage() {
  if (isToolDisabled("python-dict-to-json")) {
    notFound();
  }

  return (
    <>
      <PythonDictToJson />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
