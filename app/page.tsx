import type { Metadata } from "next";
import MarkdownEditor from "@/components/tools/MarkdownEditor";

export const metadata: Metadata = {
  title: "Markdown Editor — Live Preview Online",
  description: "Convert Markdown to HTML in real-time. Free online Markdown editor with syntax highlighting, dark mode, and instant live preview.",
  keywords: ["markdown editor", "markdown to html", "online markdown editor", "live markdown preview"],
  alternates: { canonical: "https://trymarkdown.com/" },
  openGraph: { title: "Markdown Editor — Live Preview Online", description: "Convert Markdown to HTML in real-time with syntax highlighting.", url: "https://trymarkdown.com/" },
};

const jsonLd = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Markdown Editor", applicationCategory: "DeveloperApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, url: "https://trymarkdown.com/", description: "Convert Markdown to HTML in real-time in your browser." };

export default function HomePage() { return <><MarkdownEditor /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></>; }
