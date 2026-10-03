import type { Metadata } from "next";
import Link from "@/components/static-link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { APP_CONFIG } from "@/config/app";
import { DownloadActions } from "@/components/download/download-actions";
import { ShareButtons } from "@/components/site-interactions";
import { formatBlogDate, getAllPosts, getPostBySlug } from "@/lib/blog";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };
  const canonical = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical },
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date, authors: [post.author], images: [post.cover || "/og-default.png"] },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [post.cover || "/og-default.png"] },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const related = getAllPosts().filter((candidate) => candidate.slug !== post.slug && candidate.tags.some((tag) => post.tags.includes(tag))).slice(0, 2);
  const url = `${APP_CONFIG.siteUrl.replace(/\/$/, "")}/blog/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    image: `${APP_CONFIG.siteUrl.replace(/\/$/, "")}${post.cover || "/og-default.png"}`,
    mainEntityOfPage: url,
    publisher: { "@type": "Organization", name: APP_CONFIG.appName },
  };

  return <main className="inner-page article-page"><div className="container"><Link href="/blog" className="back-link"><ArrowLeft size={16} /> All articles</Link><article><header className="article-header"><div className="post-tags">{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><h1>{post.title}</h1><p className="article-excerpt">{post.excerpt}</p><div className="article-byline"><span>By {post.author}</span><span>{formatBlogDate(post.date)}</span><span><Clock3 size={15} /> {post.readingTime} min read</span></div><ShareButtons url={url} title={post.title} /></header><div className="article-cover"><span className="cover-mark">✳</span><span>{post.tags[0] ?? "A note for your route"}</span></div><div className="prose"><ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown></div></article>
    <section className="article-download" id="download"><div><span className="eyebrow">MADE FOR YOUR DAILY ROUTE</span><h2>Keep the details together.</h2><p>Milk Management is being prepared for local milk distributors. Find out about app availability.</p></div><DownloadActions /></section>
    {related.length > 0 && <section className="related-posts"><div className="related-heading"><div><span className="eyebrow">KEEP READING</span><h2>More practical guides</h2></div><Link className="text-link" href="/blog">All articles <ArrowRight size={15} /></Link></div><div className="related-grid">{related.map((item) => <Link className="related-card" href={`/blog/${item.slug}`} key={item.slug}><span>{item.tags[0]}</span><b>{item.title}</b><small>{item.readingTime} min read <ArrowRight size={14} /></small></Link>)}</div></section>}
    </div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} /></main>;
}
