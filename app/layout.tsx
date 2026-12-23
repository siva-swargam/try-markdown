import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://trymarkdown.com"),
  title: { default: "TryMarkdown — Free Online Developer Tools", template: "%s | TryMarkdown" },
  description:
    "Free online developer tools that work right in your browser: live Markdown editor, Python Dict to JSON converter, CSV to JSON converter, and PDF to JSON converter. No sign-up required.",
  keywords: [
    "free developer tools",
    "online developer tools",
    "markdown editor online",
    "csv to json converter",
    "python dict to json",
    "pdf to json converter",
    "json converter tools",
    "browser dev tools",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://trymarkdown.com",
    siteName: "TryMarkdown",
    title: "TryMarkdown — Free Online Developer Tools",
    description:
      "Fast, free browser-based developer tools: Markdown editor, Python Dict to JSON, CSV to JSON, and PDF to JSON.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TryMarkdown — Free Online Developer Tools",
    description:
      "Free online Markdown editor, Python Dict to JSON, CSV to JSON, and PDF to JSON converters.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrains.variable} bg-gray-50 font-sans text-gray-900 antialiased transition-colors dark:bg-gray-950 dark:text-gray-100`}
      >
        <Nav />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
