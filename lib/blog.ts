import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type BlogPost = {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  tags: string[];
  cover: string;
  author: string;
  content: string;
  readingTime: number;
};

const postsDirectory = path.join(process.cwd(), "content", "blog");

function parsePost(fileName: string): BlogPost {
  const source = fs.readFileSync(path.join(postsDirectory, fileName), "utf8");
  const { data, content } = matter(source);
  const words = content.trim().split(/\s+/).length;

  if (
    typeof data.title !== "string" ||
    typeof data.slug !== "string" ||
    typeof data.date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
    typeof data.excerpt !== "string" ||
    !Array.isArray(data.tags) ||
    !data.tags.every((tag: unknown) => typeof tag === "string") ||
    typeof data.cover !== "string" ||
    typeof data.author !== "string"
  ) {
    throw new Error(`Invalid frontmatter in blog post: ${fileName}`);
  }
  const parsedDate = new Date(`${data.date}T00:00:00Z`);
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== data.date) {
    throw new Error(`Invalid publication date in blog post: ${fileName}`);
  }

  return {
    title: data.title,
    slug: data.slug,
    date: data.date,
    excerpt: data.excerpt,
    tags: data.tags,
    cover: data.cover,
    author: data.author,
    content,
    readingTime: Math.max(1, Math.ceil(words / 200)),
  };
}

export function formatBlogDate(date: string): string {
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
}

export function getAllPosts(): BlogPost[] {
  return fs.readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map(parsePost)
    .sort((left, right) => right.date.localeCompare(left.date));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
