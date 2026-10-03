import type { Metadata } from "next";
import { formatBlogDate, getAllPosts } from "@/lib/blog";
import { BlogFilter } from "@/components/site-interactions";

export const metadata: Metadata = {
  title: "Milk delivery guides and ideas",
  description: "Friendly, practical guides to milk delivery records, billing, customer communication, and running a smoother dairy route.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = Array.from(new Set(posts.flatMap((post) => post.tags))).sort();

  const cards = posts.map(({ title, slug, date, excerpt, tags: postTags, readingTime }) => ({ title, slug, date, formattedDate: formatBlogDate(date), excerpt, tags: postTags, readingTime }));
  return <main className="inner-page blog-page"><div className="container"><div className="blog-hero"><span className="eyebrow">NOTES FOR YOUR ROUTE</span><h1>Small ideas for<br /><span>smoother mornings.</span></h1><p>Practical, friendly guides for the details behind every milk delivery.</p></div><BlogFilter tags={tags} posts={cards} />
  </div></main>;
}
