export interface Tool {
  slug: string;
  name: string;
  description: string;
  path: string;
  emoji: string;
  keywords: string[];
  disabled: boolean;
}

export const tools: Tool[] = [
  {
    slug: "markdown",
    name: "Markdown Editor",
    description: "Free online Markdown editor with live HTML preview, GitHub Flavored Markdown, syntax highlighting, and fullscreen mode.",
    path: "/",
    emoji: "✍️",
    keywords: [
      "markdown editor",
      "online markdown editor",
      "markdown to html",
      "live markdown preview",
      "markdown viewer",
      "github flavored markdown editor",
      "free markdown editor",
      "markdown previewer online",
      "readme editor",
      "md to html converter",
    ],
    disabled: false,
  },
  {
    slug: "python-dict-to-json",
    name: "Python Dict → JSON",
    description: "Convert Python dictionary syntax to valid, formatted JSON instantly. Handles single quotes, True/False/None, and trailing commas.",
    path: "/tools/python-dict-to-json",
    emoji: "🐍",
    keywords: [
      "python dict to json",
      "convert python dict to json",
      "python dictionary to json online",
      "python to json converter",
      "single quote json to valid json",
      "fix python json",
      "true false none to json",
      "python dict formatter",
      "json converter online",
      "free python to json tool",
    ],
    disabled: false,
  },
  {
    slug: "csv-to-json",
    name: "CSV → JSON",
    description: "Convert CSV text or upload a .csv file to valid JSON online. Auto-detects delimiters, supports quoted fields, headers, and download.",
    path: "/tools/csv-to-json",
    emoji: "📊",
    keywords: [
      "csv to json",
      "csv to json converter",
      "convert csv to json online",
      "free csv to json",
      "csv parser online",
      "excel csv to json",
      "tsv to json",
      "csv file to json converter",
      "online csv to json tool",
      "bulk csv to json",
    ],
    disabled: false,
  },
  {
    slug: "pdf-to-json",
    name: "PDF → JSON",
    description: "Convert PDF files (up to 5 MB) to structured JSON online. Fast drag-and-drop PDF upload with instant preview and download.",
    path: "/tools/pdf-to-json",
    emoji: "📄",
    keywords: [
      "pdf to json",
      "pdf to json converter",
      "convert pdf to json online",
      "extract json from pdf",
      "pdf parser to json",
      "pdf data extractor",
      "pdf to structured json",
      "free pdf to json converter",
      "online pdf to json tool",
      "pdf table to json",
    ],
    disabled: true,
  },
];

export function getEnabledTools(): Tool[] {
  return tools.filter((tool) => !tool.disabled);
}

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function isToolDisabled(slug: string): boolean {
  const tool = getToolBySlug(slug);
  return tool ? tool.disabled : true;
}
