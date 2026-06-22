import type { ReactNode } from "react";

interface ToolLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function ToolLayout({ title, description, children }: ToolLayoutProps) {
  return <section className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-screen-xl flex-col px-4 py-8"><header className="mb-6"><h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">{title}</h1><p className="mt-2 max-w-3xl text-sm text-gray-500 dark:text-gray-400">{description}</p></header>{children}</section>;
}
