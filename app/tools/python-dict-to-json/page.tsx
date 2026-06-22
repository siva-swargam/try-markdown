import type { Metadata } from "next";
import PythonDictToJson from "@/components/tools/PythonDictToJson";

export const metadata: Metadata = {
  title: "Python Dict to JSON Converter — Online Free Tool",
  description: "Convert Python dictionary syntax to valid JSON instantly. Handles single quotes, True/False/None, trailing commas, and nested structures. Free and runs in your browser.",
  keywords: ["python dict to json", "convert python dict json", "python to json converter", "python dictionary json online"],
  alternates: { canonical: "https://trymarkdown.com/tools/python-dict-to-json" },
  openGraph: { title: "Python Dict to JSON Converter", description: "Convert Python dictionary syntax to valid JSON instantly.", url: "https://trymarkdown.com/tools/python-dict-to-json" },
};

const jsonLd = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Python Dict to JSON Converter", applicationCategory: "DeveloperApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, url: "https://trymarkdown.com/tools/python-dict-to-json", description: "Convert Python dictionary syntax to valid JSON instantly in your browser." };

export default function PythonDictToJsonPage() { return <><PythonDictToJson /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></>; }
