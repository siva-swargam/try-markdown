import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CsvToJson from "@/components/tools/CsvToJson";
import { getToolBySlug, isToolDisabled } from "@/lib/tools-registry";

const tool = getToolBySlug("csv-to-json");

export const metadata: Metadata = {
  title: "CSV to JSON Converter — Free Online CSV Parser",
  description:
    "Convert CSV text or upload a .csv file to valid, formatted JSON instantly. Supports auto-detected delimiters (comma, semicolon, tab, pipe), quoted fields, header toggle, copy, and download.",
  keywords: tool?.keywords,
  alternates: { canonical: "https://trymarkdown.com/tools/csv-to-json" },
  openGraph: {
    title: "CSV to JSON Converter — Free Online CSV Parser",
    description:
      "Paste CSV text or upload a .csv file and convert it to clean JSON right in your browser.",
    url: "https://trymarkdown.com/tools/csv-to-json",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV to JSON Converter — Free Online",
    description: "Convert CSV files or text to formatted JSON instantly with auto delimiter detection.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "CSV to JSON Converter",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: "https://trymarkdown.com/tools/csv-to-json",
    description: "Convert CSV text or files to valid JSON instantly in your browser.",
    featureList: [
      "Upload .csv files or paste raw CSV text",
      "Auto-detect comma, semicolon, tab, or pipe delimiters",
      "Handles quoted fields and escaped quotes",
      "First-row header and whitespace trimming toggles",
      "Copy or download formatted JSON",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is my CSV file uploaded to a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. CSV to JSON conversion runs 100% locally in your browser for privacy and speed.",
        },
      },
    ],
  },
];

export default function CsvToJsonPage() {
  if (isToolDisabled("csv-to-json")) {
    notFound();
  }

  return (
    <>
      <CsvToJson />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
