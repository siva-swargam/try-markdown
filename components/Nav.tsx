"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getEnabledTools } from "@/lib/tools-registry";

export default function Nav() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const dark = window.localStorage.getItem("theme") === "dark";
    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);
  }, []);

  const toggleTheme = () => {
    const dark = !isDark;
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("theme", dark ? "dark" : "light");
    setIsDark(dark);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur transition-colors dark:border-gray-800 dark:bg-gray-950/95">
      <div className="mx-auto flex h-12 max-w-screen-xl items-center gap-4 overflow-x-auto px-4">
        <Link href="/" className="shrink-0 font-mono text-sm font-bold text-purple-600 transition-colors hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300">TryMarkdown</Link>
        <span className="shrink-0 text-gray-300 dark:text-gray-700">|</span>
        {getEnabledTools().map((tool) => {
          const active = pathname === tool.path;
          return <Link key={tool.slug} href={tool.path} className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1 text-sm transition-colors ${active ? "bg-purple-100 font-medium text-purple-700 dark:bg-purple-900/50 dark:text-purple-300" : "text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"}`}>{tool.emoji} {tool.name}</Link>;
        })}
        <Link href="/tools" className="ml-auto shrink-0 whitespace-nowrap text-xs text-gray-500 transition-colors hover:text-gray-800 dark:hover:text-gray-300">All tools →</Link>
        <button type="button" onClick={toggleTheme} className="shrink-0 rounded-md border border-gray-200 px-2.5 py-1 text-xs text-gray-600 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800" aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}>{isDark ? "☀️ Light" : "🌙 Dark"}</button>
      </div>
    </nav>
  );
}
