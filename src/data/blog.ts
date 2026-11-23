export interface Blog {
  slug: string;
  title: string;
  description: string;
  content: string;
  tags: string[];
  date: string;
  readTime: string;
}

type BlogFrontmatter = Omit<Blog, "content">;

const blogModules = import.meta.glob("../content/blogs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const parseValue = (value: string): string => {
  const trimmed = value.trim();
  if ((trimmed.startsWith("\"") && trimmed.endsWith("\"")) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
};

const parseFrontmatter = (source: string, sourcePath: string): { metadata: BlogFrontmatter; content: string } => {
  const normalized = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const lines = normalized.split("\n");
  const fileName = sourcePath.split("/").pop()?.replace(/\.md$/i, "") ?? "untitled";
  const fallbackSlug = fileName.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-").replace(/^-|-$/g, "");
  const fallbackDescription = lines.find((line) => line.trim())?.trim().slice(0, 120) ?? "";
  const fallbackDate = fileName.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  const fallbackMetadata: BlogFrontmatter = {
    slug: fallbackSlug,
    title: fileName,
    description: fallbackDescription,
    tags: [],
    date: fallbackDate ? fallbackDate[1] + "-" + fallbackDate[2].padStart(2, "0") + "-" + fallbackDate[3].padStart(2, "0") : "1970-01-01",
    readTime: "约 1 分钟阅读",
  };

  if (lines[0].trim() !== "---") {
    return { metadata: fallbackMetadata, content: normalized.trim() };
  }
  const closingIndex = lines.indexOf("---", 1);
  if (closingIndex === -1) {
    return { metadata: fallbackMetadata, content: normalized.trim() };
  }

  const metadata: Record<string, string | string[]> = {};
  let activeListKey: string | undefined;
  for (const line of lines.slice(1, closingIndex)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("- ") && activeListKey) {
      const current = metadata[activeListKey];
      metadata[activeListKey] = [...(Array.isArray(current) ? current : []), parseValue(trimmed.slice(2))];
      continue;
    }
    const separator = trimmed.indexOf(":");
    if (separator === -1) continue;
    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim();
    if (!value) {
      metadata[key] = [];
      activeListKey = key;
    } else {
      metadata[key] = value.startsWith("[") && value.endsWith("]")
        ? value.slice(1, -1).split(",").map(parseValue).filter(Boolean)
        : parseValue(value);
      activeListKey = undefined;
    }
  }

  const slug = typeof metadata.slug === "string" && metadata.slug
    ? metadata.slug
    : fileName.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-").replace(/^-|-$/g, "");
  const tags = Array.isArray(metadata.tags) ? metadata.tags : typeof metadata.tags === "string" ? metadata.tags.split(",").map((tag) => tag.trim()).filter(Boolean) : [];
  const date = typeof metadata.date === "string" ? metadata.date : typeof metadata.published === "string" ? metadata.published : new Date().toISOString().slice(0, 10);

  return {
    metadata: {
      slug,
      title: typeof metadata.title === "string" ? metadata.title : fileName,
      description: typeof metadata.description === "string" ? metadata.description : "",
      tags,
      date,
      readTime: typeof metadata.readTime === "string" ? metadata.readTime : "约 1 分钟阅读",
    },
    content: lines.slice(closingIndex + 1).join("\n").trim(),
  };
};

export const blogs: Blog[] = Object.entries(blogModules)
  .map(([path, source]) => {
    const { metadata, content } = parseFrontmatter(source, path);
    return { ...metadata, content, path };
  })
  .sort((a, b) => b.date.localeCompare(a.date))
  .map(({ path: _path, ...blog }) => blog);
