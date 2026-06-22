import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://trymarkdown.com"),
  title: { default: "TryMarkdown — Free Developer Tools", template: "%s | TryMarkdown" },
  description: "Free online developer tools: Markdown editor, Python Dict to JSON converter, and more.",
  openGraph: { type: "website", url: "https://trymarkdown.com", siteName: "TryMarkdown" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={`${inter.variable} ${jetbrains.variable} bg-gray-50 font-sans text-gray-900 antialiased transition-colors dark:bg-gray-950 dark:text-gray-100`}><Nav /><main className="min-h-screen">{children}</main></body></html>;
}
