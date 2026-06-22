export interface Tool {
  slug: string;
  name: string;
  description: string;
  path: string;
  emoji: string;
  keywords: string[];
}

export const tools: Tool[] = [
  {
    slug: "markdown",
    name: "Markdown Editor",
    description: "Convert Markdown to HTML in real-time with syntax highlighting and a live preview.",
    path: "/",
    emoji: "✍️",
    keywords: ["markdown editor", "markdown to html", "live markdown preview", "online markdown"],
  },
  {
    slug: "python-dict-to-json",
    name: "Python Dict → JSON",
    description: "Convert Python dictionary syntax to valid JSON instantly, including nested structures.",
    path: "/tools/python-dict-to-json",
    emoji: "🐍",
    keywords: ["python dict to json", "convert python dictionary json", "python to json online", "dict json converter"],
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}
