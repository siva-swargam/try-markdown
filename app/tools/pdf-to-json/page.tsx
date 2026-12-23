import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PdfToJson from "@/components/tools/PdfToJson";
import { getToolBySlug, isToolDisabled } from "@/lib/tools-registry";

const tool = getToolBySlug("pdf-to-json");

export const metadata: Metadata = {
  title: "PDF to JSON Converter — Extract Structured JSON from PDF",
  description:
    "Upload a PDF file (up to 5 MB) and convert its content into structured JSON online. Simple drag-and-drop interface with instant JSON preview, one-click copy, and download.",
  keywords: tool?.keywords,
  alternates: { canonical: "https://trymarkdown.com/tools/pdf-to-json" },
  openGraph: {
    title: "PDF to JSON Converter — Free Online Tool",
    description:
      "Convert PDF files up to 5 MB into structured JSON with drag-and-drop upload, preview, and download.",
    url: "https://trymarkdown.com/tools/pdf-to-json",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PDF to JSON Converter — Free Online",
    description: "Upload a PDF (up to 5 MB) and extract clean JSON output.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PDF to JSON Converter",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: "https://trymarkdown.com/tools/pdf-to-json",
    description: "Upload a PDF file (up to 5 MB) and convert its content to structured JSON.",
    featureList: [
      "Drag-and-drop or browse PDF upload",
      "5 MB maximum file size validation",
      "Live JSON output preview",
      "One-click copy and download JSON",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the maximum PDF file size allowed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can upload PDF files up to 5 MB per conversion.",
        },
      },
    ],
  },
];

export default function PdfToJsonPage() {
  if (isToolDisabled("pdf-to-json")) {
    notFound();
  }

  return (
    <>
      <PdfToJson />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
