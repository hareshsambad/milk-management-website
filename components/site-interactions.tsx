"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "@/components/static-link";
import { ArrowRight, BookOpen, Check, Copy, Menu, MessageCircle, Milk, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { APP_CONFIG } from "@/config/app";
import { sectionRevealTransition, sectionRevealVariants } from "@/lib/animations";
import type { BlogPost } from "@/lib/blog";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label={`${APP_CONFIG.appName} home`} onClick={() => setOpen(false)}><span className="brand-mark"><Milk size={19} /></span><span>milk<span className="brand-dot">.</span></span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/#problem">The problem</Link><Link href="/#how">How it works</Link><Link href="/#features">Features</Link><Link href="/blog">Blog</Link>
        </nav>
        <Link className="button button-primary nav-cta" href="/download">Download app <ArrowRight size={16} /></Link>
        <button className="menu-toggle" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation"><Link href="/#problem" onClick={() => setOpen(false)}>The problem</Link><Link href="/#how" onClick={() => setOpen(false)}>How it works</Link><Link href="/#features" onClick={() => setOpen(false)}>Features</Link><Link href="/blog" onClick={() => setOpen(false)}>Blog</Link><Link href="/download" className="mobile-nav-cta" onClick={() => setOpen(false)}>Download app <ArrowRight size={16} /></Link></nav>}
    </header>
  );
}

export function Reveal({ children, className }: { children: React.ReactNode; className: string }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : "hidden"} whileInView={reduceMotion ? undefined : "visible"} variants={sectionRevealVariants} viewport={{ once: true, amount: 0.12 }} transition={sectionRevealTransition}>{children}</motion.div>;
}

export function ShowcaseTabs() {
  const [tab, setTab] = useState("Daily entry");
  const tabs = ["Daily entry", "Bill", "Payments", "Balance"];

  return (
    <div className="showcase-widget">
      <div className="showcase-tabs" role="tablist" aria-label="Example app screens">{tabs.map((item) => <button key={item} type="button" role="tab" aria-selected={tab === item} className={tab === item ? "showcase-tab selected" : "showcase-tab"} onClick={() => setTab(item)}>{item}</button>)}</div>
      <div className="showcase-screen" role="tabpanel">
        <div className="showcase-phone-header"><span>{tab === "Daily entry" ? "Today · 10-10-2026" : "January · Example"}</span><span className="avatar">R</span></div>
        {tab === "Daily entry" && <><h3>Milk delivery</h3><div className="showcase-row"><span><b>Raj</b><small>Morning</small></span><strong>1 L <Check size={14} /></strong></div><div className="showcase-row"><span><b>Amit</b><small>Morning</small></span><strong>2 L <Check size={14} /></strong></div><div className="showcase-row"><span><b>Jay</b><small>Evening</small></span><strong>1 L <Check size={14} /></strong></div></>}
        {tab === "Bill" && <><h3>Monthly bill</h3><div className="showcase-highlight"><small>JANUARY TOTAL</small><b>₹1,850</b></div><div className="showcase-row"><span><b>Milk delivered</b><small>Example entries</small></span><strong>31 L</strong></div></>}
        {tab === "Payments" && <><h3>Payment received</h3><div className="showcase-highlight mint-highlight"><small>PAID IN JANUARY</small><b>₹1,500</b></div><div className="showcase-row"><span><b>Payment record</b><small>Example transaction</small></span><strong>Recorded</strong></div></>}
        {tab === "Balance" && <><h3>Balance summary</h3><div className="balance-equation"><span>Bill <b>₹1,850</b></span><i>−</i><span>Paid <b>₹1,500</b></span></div><div className="showcase-highlight balance-highlight"><small>REMAINING BALANCE</small><b>₹350</b></div></>}
        <p className="screen-disclaimer">Illustrative example · Not live app data</p>
      </div>
    </div>
  );
}

export function FaqList({ items }: { items: Array<{ question: string; answer: string }> }) {
  return <div className="faq-list">{items.map((item) => <details className="faq-item" key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div>;
}

export function EarlyAccessForm() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!APP_CONFIG.formEndpoint) {
      setMessage("The early-access form is not connected yet. Please check back soon.");
      return;
    }
    setSubmitting(true);
    setMessage("");
    const form = event.currentTarget;
    try {
      const response = await fetch(APP_CONFIG.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`The form service responded with ${response.status}.`);
      form.reset();
      setMessage("Thanks — your request has been sent.");
    } catch (error) {
      console.error("Unable to submit the early-access form.", error);
      setMessage("We could not send your request. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    {!APP_CONFIG.formEndpoint && <p className="form-availability">The early-access form is not connected yet, so details are not being collected. Check back when the app is closer to release.</p>}
    <div className="form-row"><label>Your name<input name="name" autoComplete="name" required placeholder="e.g. Raj Patel" /></label><label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" required inputMode="tel" placeholder="+91 98765 43210" pattern="[+0-9 ()-]{8,20}" /></label></div>
    <div className="form-row"><label>Number of customers<select name="customers" defaultValue="" required><option value="" disabled>Select a range</option><option>Under 50</option><option>50–100</option><option>101–300</option><option>301–500</option><option>More than 500</option></select></label><label>Your city<input name="city" autoComplete="address-level2" required placeholder="e.g. Ahmedabad" /></label></div>
    <button className="button button-primary form-submit" type="submit" disabled={submitting || !APP_CONFIG.formEndpoint}>{submitting ? "Sending…" : APP_CONFIG.formEndpoint ? "Request early access" : "Form not connected"} <ArrowRight size={17} /></button>
    {message && <p className="form-message" role="status">{message}</p>}
    <p className="form-small"><Check size={14} /> No spam. We’ll only contact you about your request.</p>
  </form>;
}

export function StickyDownloadBar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const section = document.querySelector("#download, #notify");
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0.1 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const appAvailable = APP_CONFIG.apkAvailable && Boolean(APP_CONFIG.apkUrl);
  return <div className={`sticky-download-bar${visible ? "" : " sticky-download-hidden"}`}><span><b>Milk Management</b><small>{appAvailable ? "Android app available" : "Android app · Coming soon"}</small></span><Link href="/download" className="button button-primary">{appAvailable ? "Download" : "Get notified"} <ArrowRight size={15} /></Link></div>;
}

type BlogCardData = Pick<BlogPost, "title" | "slug" | "date" | "excerpt" | "tags" | "readingTime"> & { formattedDate: string };

export function BlogFilter({ tags, posts }: { tags: string[]; posts: BlogCardData[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = posts.filter((post) => {
    const matchesQuery = `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase().includes(normalizedQuery);
    return matchesQuery && (tag === "All" || post.tags.includes(tag));
  });

  return <>
    <div className="blog-filters"><label className="blog-search"><span className="sr-only">Search articles</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search practical guides…" /></label><div className="tag-filters" aria-label="Filter articles by topic">{["All", ...tags].map((item) => <button type="button" key={item} onClick={() => setTag(item)} className={tag === item ? "tag-filter active" : "tag-filter"} aria-pressed={tag === item}>{item}</button>)}</div></div>
    <div className="blog-list-grid" aria-live="polite">{filteredPosts.map((post, index) => <article className={`post-card post-card-${index % 3}`} key={post.slug}><div className="post-illustration"><BookOpen size={25} /><span>{String(index + 1).padStart(2, "0")}</span></div><div className="post-card-body"><div className="post-meta"><time dateTime={post.date}>{post.formattedDate}</time><span>{post.readingTime} min read</span></div><h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2><p>{post.excerpt}</p><div className="post-tags">{post.tags.map((postTag) => <span key={postTag}>{postTag}</span>)}</div><Link href={`/blog/${post.slug}`} className="text-link">Read article <ArrowRight size={15} /></Link></div></article>)}</div>
    {filteredPosts.length === 0 && <p className="blog-empty" role="status">No articles match that search. Try a different word or topic.</p>}
  </>;
}

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Unable to copy the article link.", error);
      window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;
    }

  }
  return <div className="share-buttons"><a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Share on WhatsApp</a><button type="button" onClick={copy}><Copy size={15} />{copied ? "Copied" : "Copy link"}</button></div>;
}

export function WhatsAppContact({ label = "Chat on WhatsApp" }: { label?: string }) {
  if (!APP_CONFIG.whatsappNumber) return null;
  return <a className="whatsapp-contact" href={`https://wa.me/${APP_CONFIG.whatsappNumber}`} target="_blank" rel="noreferrer"><MessageCircle size={16} />{label}</a>;
}
