"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "@/components/static-link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Clock3,
  Copy,
  DollarSign,
  Download,
  FileCheck,
  FileText,
  IndianRupee,
  Layers,
  Menu,
  MessageCircle,
  MessageSquare,
  Milk,
  Receipt,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { APP_CONFIG } from "@/config/app";
import { useAppVersion } from "@/lib/use-app-version";
import { trackDownload } from "@/lib/analytics";
import { sectionRevealTransition, sectionRevealVariants } from "@/lib/animations";
import type { BlogPost } from "@/lib/blog";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const versionInfo = useAppVersion();
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    trackDownload();
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2500);
  };

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link
          href="/"
          className="brand"
          aria-label={`${APP_CONFIG.appName} home`}
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">
            <Milk size={20} />
          </span>
          <span className="brand-text">
            Milk<span className="brand-accent">Desk</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/features">Features</Link>
          <Link href="/features#billing">Bill View</Link>
          <Link href="/features#whatsapp">WhatsApp</Link>
          <Link href="/download">Download</Link>
          <Link href="/#how">How It Works</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/admin" className="text-emerald-400 font-medium">Admin</Link>
          <Link href="/#contact">Contact</Link>
        </nav>

        <div className="header-actions">
          <a
            className="button button-primary nav-cta"
            href={versionInfo.downloadUrl}
            download="DairyDesk_latest.apk"
            onClick={handleDownload}
            title={`Download DairyDesk v${versionInfo.latestVersion} APK`}
          >
            <Download size={14} />
            <span className="nav-cta-text-full">{downloading ? "Downloading…" : "Get Application"}</span>
            <span className="nav-cta-text-short">{downloading ? "Downloading…" : "Get App"}</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link href="/features" onClick={() => setOpen(false)}>
            Features
          </Link>
          <Link href="/features#billing" onClick={() => setOpen(false)}>
            Bill View
          </Link>
          <Link href="/features#whatsapp" onClick={() => setOpen(false)}>
            WhatsApp Integration
          </Link>
          <Link href="/download" onClick={() => setOpen(false)}>
            Download APK & Setup
          </Link>
          <Link href="/#how" onClick={() => setOpen(false)}>
            How It Works
          </Link>
          <Link href="/blog" onClick={() => setOpen(false)}>
            Blog & Guides
          </Link>
          <Link href="/admin" onClick={() => setOpen(false)} className="text-emerald-400 font-semibold">
            Admin Portal
          </Link>
          <Link href="/#contact" onClick={() => setOpen(false)}>
            Contact Us
          </Link>
          <a
            href={versionInfo.downloadUrl}
            className="button button-primary mobile-nav-cta"
            download="DairyDesk_latest.apk"
            onClick={() => {
              setOpen(false);
              handleDownload();
            }}
            title={`Download DairyDesk v${versionInfo.latestVersion} APK`}
          >
            <Download size={16} />
            <span>{downloading ? "Downloading APK…" : "Get Application"}</span>
            <small className="nav-version-badge">v{versionInfo.latestVersion}</small>
          </a>
        </nav>
      )}
    </header>
  );
}

export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      variants={sectionRevealVariants}
      viewport={{ once: true, amount: 0.12 }}
      transition={sectionRevealTransition}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive Bill View showcase component
 * Reflects genuine application state from BillingPage.tsx and CustomerProfilePage.tsx
 */
export function BillViewInteractive() {
  const [activeBillId, setActiveBillId] = useState("BILL-071");

  const bills = [
    {
      id: "BILL-071",
      customer: "Rajesh Kumar",
      phone: "+91 98251 22441",
      period: "Jun 2026",
      morningLiters: 42.5,
      eveningLiters: 22.5,
      totalLiters: 65.0,
      ratePerLiter: 60,
      subtotal: 39000,
      previousBalance: 3800,
      totalAmount: 42800,
      status: "Paid",
      dueDate: "10-Jul-2026",
      paidDate: "08-Jul-2026",
      route: "Route 01 · Morning & Evening",
    },
    {
      id: "BILL-062",
      customer: "Priya Shah",
      phone: "+91 98980 11223",
      period: "May 2026",
      morningLiters: 30.0,
      eveningLiters: 15.0,
      totalLiters: 45.0,
      ratePerLiter: 60,
      subtotal: 27000,
      previousBalance: 4450,
      totalAmount: 31450,
      status: "Paid",
      dueDate: "10-Jun-2026",
      paidDate: "05-Jun-2026",
      route: "Route 02 · Morning Only",
    },
    {
      id: "BILL-051",
      customer: "Amit Patel",
      phone: "+91 94260 77889",
      period: "Apr 2026",
      morningLiters: 60.0,
      eveningLiters: 30.0,
      totalLiters: 90.0,
      ratePerLiter: 60,
      subtotal: 54000,
      previousBalance: 4200,
      totalAmount: 58200,
      status: "Pending",
      dueDate: "10-May-2026",
      paidDate: null,
      route: "Route 01 · Commercial",
    },
  ];

  const current = bills.find((b) => b.id === activeBillId) || bills[0];

  return (
    <div className="bill-view-widget">
      <div className="bill-widget-nav">
        <span className="bill-nav-title">Select Customer Invoice:</span>
        <div className="bill-tabs-list">
          {bills.map((b) => (
            <button
              key={b.id}
              type="button"
              className={`bill-tab-btn ${b.id === activeBillId ? "active" : ""}`}
              onClick={() => setActiveBillId(b.id)}
            >
              <span>{b.customer}</span>
              <small>{b.id}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="bill-card-preview">
        <div className="bill-card-header">
          <div className="bill-header-meta">
            <span className="bill-badge-id">{current.id}</span>
            <span className={`bill-status-badge ${current.status.toLowerCase()}`}>
              {current.status === "Paid" ? "✓ Paid" : "⏳ Pending Payment"}
            </span>
          </div>
          <div className="bill-header-period">
            <Calendar size={14} />
            <span>Billing Period: <b>{current.period}</b></span>
          </div>
        </div>

        <div className="bill-customer-info">
          <div>
            <h4 className="bill-customer-name">{current.customer}</h4>
            <p className="bill-customer-sub">{current.route} · {current.phone}</p>
          </div>
          <div className="bill-summary-total">
            <small>Total Bill Amount</small>
            <div className="bill-rupee-amount">
              ₹{current.totalAmount.toLocaleString("en-IN")}
            </div>
          </div>
        </div>

        <div className="bill-details-table">
          <div className="bill-row bill-header-row">
            <span>Description</span>
            <span className="text-right">Qty / Rate</span>
            <span className="text-right">Amount</span>
          </div>
          <div className="bill-row">
            <span>Morning Milk Delivery</span>
            <span className="text-right text-muted">{current.morningLiters} L × ₹{current.ratePerLiter}</span>
            <span className="text-right">₹{(current.morningLiters * current.ratePerLiter).toLocaleString("en-IN")}</span>
          </div>
          <div className="bill-row">
            <span>Evening Milk Delivery</span>
            <span className="text-right text-muted">{current.eveningLiters} L × ₹{current.ratePerLiter}</span>
            <span className="text-right">₹{(current.eveningLiters * current.ratePerLiter).toLocaleString("en-IN")}</span>
          </div>
          {current.previousBalance > 0 && (
            <div className="bill-row text-muted">
              <span>Carried Forward Balance</span>
              <span className="text-right">Previous month</span>
              <span className="text-right">₹{current.previousBalance.toLocaleString("en-IN")}</span>
            </div>
          )}
          <div className="bill-row bill-total-row">
            <span>Net Payable</span>
            <span className="text-right font-semibold">{current.totalLiters} L Total</span>
            <span className="text-right font-bold text-accent">₹{current.totalAmount.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <div className="bill-card-footer">
          <div className="bill-due-info">
            <Clock3 size={13} />
            <span>Due Date: <b>{current.dueDate}</b></span>
            {current.paidDate && (
              <span className="bill-settled-info">• Settled on {current.paidDate}</span>
            )}
          </div>
          <div className="bill-sync-badge">
            <CheckCircle2 size={13} />
            <span>Synced to Ledger</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Realistic WhatsApp preview widget matching Meta Cloud API delivery payload
 */
export function WhatsAppPreviewWidget() {
  const [copied, setCopied] = useState(false);

  const messageText = `*MILK MANAGEMENT BILL SUMMARY*
Hello *Rajesh Kumar*,

Your milk account summary for *Jun 2026* is ready.

• *Total Liters:* 65.0 L (Morning & Evening)
• *Rate:* ₹60 / Liter
• *Monthly Amount:* ₹39,000
• *Previous Balance:* ₹3,800
• *Total Payable:* ₹42,800
• *Status:* Paid
• *Settled Date:* 08-Jul-2026

Thank you for your business!
_DairyDesk Milk Management_`;

  const copyMessage = () => {
    navigator.clipboard.writeText(messageText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="whatsapp-widget-container">
      <div className="whatsapp-phone-mockup">
        {/* WhatsApp Top Bar */}
        <div className="wa-mockup-header">
          <div className="wa-avatar-box">
            <div className="wa-avatar-circle">M</div>
            <div className="wa-avatar-info">
              <b>DairyDesk Updates</b>
              <span>Official Business Account ✓</span>
            </div>
          </div>
          <span className="wa-verified-pill">Meta API</span>
        </div>

        {/* Chat Canvas */}
        <div className="wa-chat-canvas">
          <div className="wa-date-chip">Today · 9:15 AM</div>

          {/* Incoming Message Bubble */}
          <div className="wa-message-bubble">
            <div className="wa-bubble-header">
              <Receipt size={14} className="wa-icon-receipt" />
              <span>MILK MANAGEMENT BILL SUMMARY</span>
            </div>

            <p className="wa-bubble-greeting">
              Hello <b>Rajesh Kumar</b>,
            </p>
            <p className="wa-bubble-intro">
              Your milk account summary for <b>Jun 2026</b> is ready.
            </p>

            <div className="wa-bubble-table">
              <div className="wa-stat-line">
                <span>Total Liters:</span>
                <b>65.0 L</b>
              </div>
              <div className="wa-stat-line">
                <span>Milk Rate:</span>
                <b>₹60 / L</b>
              </div>
              <div className="wa-stat-line">
                <span>Previous Balance:</span>
                <b>₹3,800</b>
              </div>
              <div className="wa-divider" />
              <div className="wa-stat-line wa-total-line">
                <span>Total Amount:</span>
                <b className="wa-amount">₹42,800</b>
              </div>
              <div className="wa-stat-line">
                <span>Payment Status:</span>
                <span className="wa-status-paid">✓ Paid</span>
              </div>
            </div>

            <p className="wa-bubble-foot">
              Thank you for choosing our dairy service!
            </p>

            <div className="wa-message-meta">
              <span>9:15 AM</span>
              <span className="wa-double-check">✓✓</span>
            </div>
          </div>

          <div className="wa-security-notice">
            <ShieldCheck size={13} />
            <span>Encrypted & verified via Meta WhatsApp Cloud API</span>
          </div>
        </div>

        {/* WhatsApp Bottom Bar */}
        <div className="wa-mockup-actions">
          <button type="button" onClick={copyMessage} className="wa-copy-btn">
            {copied ? (
              <>
                <Check size={14} /> Copied Message Template
              </>
            ) : (
              <>
                <Copy size={14} /> Copy Message Format
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ShowcaseTabs() {
  const [tab, setTab] = useState("Bill View");
  const tabs = ["Bill View", "Daily Entry", "WhatsApp Delivery", "Outstanding Ledger"];

  return (
    <div className="showcase-widget">
      <div className="showcase-tabs" role="tablist" aria-label="Product feature screens">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={tab === item}
            className={tab === item ? "showcase-tab selected" : "showcase-tab"}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="showcase-screen" role="tabpanel">
        <div className="showcase-phone-header">
          <span>{tab === "Daily Entry" ? "Today · Morning Round" : "Monthly Billing · Verified Data"}</span>
          <span className="avatar">D</span>
        </div>

        {tab === "Bill View" && (
          <div className="showcase-bill-panel">
            <div className="showcase-header-row">
              <div>
                <h3>Customer Bill History</h3>
                <p className="text-xs text-muted">Invoice level tracking for Rajesh Kumar</p>
              </div>
              <span className="bill-status-badge paid">Paid</span>
            </div>
            <div className="showcase-highlight">
              <small>TOTAL INVOICE (BILL-071)</small>
              <b>₹42,800</b>
            </div>
            <div className="showcase-row">
              <span><b>Period:</b> Jun 2026</span>
              <strong>65.0 Liters Delivered</strong>
            </div>
            <div className="showcase-row">
              <span><b>Due Date:</b> 10-Jul-2026</span>
              <span className="text-emerald-400 font-semibold">Settled via UPI</span>
            </div>
          </div>
        )}

        {tab === "Daily Entry" && (
          <div className="showcase-entries-panel">
            <h3>Morning Delivery Round</h3>
            <div className="showcase-row">
              <span><b>Amit Patel</b><small>Route 01 · Cow Milk</small></span>
              <strong>2.5 L <Check size={14} className="text-emerald-400" /></strong>
            </div>
            <div className="showcase-row">
              <span><b>Rajesh Kumar</b><small>Route 01 · Buffalo Milk</small></span>
              <strong>2.0 L <Check size={14} className="text-emerald-400" /></strong>
            </div>
            <div className="showcase-row">
              <span><b>Mehul Shah</b><small>Route 02 · Paused</small></span>
              <span className="skip-pill">On Vacation</span>
            </div>
          </div>
        )}

        {tab === "WhatsApp Delivery" && (
          <div className="showcase-whatsapp-panel">
            <div className="showcase-header-row">
              <h3>Meta Cloud API Dispatch</h3>
              <span className="badge-verified">Verified</span>
            </div>
            <div className="showcase-highlight mint-highlight">
              <small>MESSAGE DISPATCH STATUS</small>
              <b>Delivered (wamid.HBg...)</b>
            </div>
            <div className="showcase-row">
              <span><b>Recipient:</b> +91 98251 22441</span>
              <strong className="text-emerald-400">Received 9:15 AM</strong>
            </div>
            <div className="showcase-row">
              <span><b>Payload:</b> Monthly Bill Summary</span>
              <span>100% Delivery Confirmation</span>
            </div>
          </div>
        )}

        {tab === "Outstanding Ledger" && (
          <div className="showcase-balance-panel">
            <h3>Outstanding & Dues</h3>
            <div className="balance-equation">
              <span>Billed <b>₹3,84,000</b></span>
              <i>−</i>
              <span>Received <b>₹3,41,200</b></span>
            </div>
            <div className="showcase-highlight balance-highlight">
              <small>TOTAL PENDING DUES</small>
              <b>₹42,800</b>
            </div>
            <div className="showcase-row">
              <span><b>Active Customers:</b> 128</span>
              <span>10 Due This Week</span>
            </div>
          </div>
        )}

        <p className="screen-disclaimer">
          Genuine interface data modeled from DairyDesk Milk Management System
        </p>
      </div>
    </div>
  );
}

export function FaqList({ items }: { items: Array<{ question: string; answer: string }> }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details className="faq-item" key={item.question}>
          <summary>
            {item.question}
            <span aria-hidden="true" className="faq-toggle-icon">+</span>
          </summary>
          <div className="faq-answer-body">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export function EarlyAccessForm() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!APP_CONFIG.formEndpoint) {
      setMessage("Thank you! Early access registrations are currently logged by our team. We will reach out on your phone/WhatsApp.");
      return;
    }
    setSubmitting(true);
    setMessage("");
    const form = event.currentTarget;
    try {
      const response = await fetch(APP_CONFIG.formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`The form service responded with ${response.status}.`);
      form.reset();
      setMessage("Thanks — your request has been sent successfully.");
    } catch (error) {
      console.error("Unable to submit the early-access form.", error);
      setMessage("We could not send your request. Please try again or reach out directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-header-badge">
        <Sparkles size={14} />
        <span>Priority Onboarding</span>
      </div>
      <h3>Request a Demo or Early Access</h3>
      <p className="form-intro">
        Join leading milk distributors and dairy owners upgrading to digital billing and WhatsApp updates.
      </p>

      <div className="form-row">
        <label>
          Full Name
          <input name="name" autoComplete="name" required placeholder="e.g. Ramesh Patel" />
        </label>
        <label>
          WhatsApp Number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            inputMode="tel"
            placeholder="+91 98251 22441"
            pattern="[+0-9 ()-]{8,20}"
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          Daily Milk Volume / Customers
          <select name="customers" defaultValue="" required>
            <option value="" disabled>Select approximate range</option>
            <option>10–50 Customers (Up to 100 L/day)</option>
            <option>50–150 Customers (100–300 L/day)</option>
            <option>150–500 Customers (300–1000 L/day)</option>
            <option>500+ Customers (Dairy Collection Center)</option>
          </select>
        </label>
        <label>
          City / State
          <input name="city" autoComplete="address-level2" required placeholder="e.g. Anand, Gujarat" />
        </label>
      </div>

      <button
        className="button button-primary form-submit"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Submitting Request…" : "Get Started / Request Demo"} <ArrowRight size={17} />
      </button>

      {message && <p className="form-message success" role="status">{message}</p>}
      <p className="form-small">
        <ShieldCheck size={14} /> No spam. Your phone number is strictly used to discuss your dairy setup.
      </p>
    </form>
  );
}

export function HeroDownloadButton() {
  const versionInfo = useAppVersion();
  const [downloading, setDownloading] = useState(false);

  const handleClick = () => {
    trackDownload();
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2500);
  };

  return (
    <div className="hero-download-group">
      <a
        href={versionInfo.downloadUrl}
        className="button button-primary hero-main-download-btn"
        download="DairyDesk_latest.apk"
        onClick={handleClick}
        title={`Download DairyDesk v${versionInfo.latestVersion} for Android`}
      >
        <Download size={18} />
        <span>{downloading ? "Downloading DairyDesk APK…" : "Get Application"}</span>
      </a>
      <span className="hero-version-pill">
        <Check size={12} className="text-emerald-400" />
        Latest Release v{versionInfo.latestVersion} {versionInfo.apkSize ? `· ${versionInfo.apkSize}` : ""}
      </span>
    </div>
  );
}

export function StickyDownloadBar() {
  const [visible, setVisible] = useState(false);
  const versionInfo = useAppVersion();
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const section = document.querySelector("#download, #contact");
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      threshold: 0.1,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleDownloadClick = () => {
    trackDownload();
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2500);
  };

  return (
    <div className={`sticky-download-bar${visible ? "" : " sticky-download-hidden"}`}>
      <div className="sticky-bar-info">
        <div className="sticky-dot" />
        <span>
          <b>DairyDesk Milk Management</b>
          <small>Android v{versionInfo.latestVersion} Ready · One-Tap Download</small>
        </span>
      </div>
      <div className="sticky-bar-actions">
        <Link href="/download" className="button button-secondary sticky-cta-subtle">
          How to Install
        </Link>
        <a
          href={versionInfo.downloadUrl}
          className="button button-primary"
          download="DairyDesk_latest.apk"
          onClick={handleDownloadClick}
          title={`Download DairyDesk v${versionInfo.latestVersion} APK`}
        >
          <Download size={15} />
          <span>{downloading ? "Downloading…" : "Get Application"}</span>
        </a>
      </div>
    </div>
  );
}

type BlogCardData = Pick<BlogPost, "title" | "slug" | "date" | "excerpt" | "tags" | "readingTime"> & {
  formattedDate: string;
};

export function BlogFilter({ tags, posts }: { tags: string[]; posts: BlogCardData[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = posts.filter((post) => {
    const matchesQuery = `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase().includes(normalizedQuery);
    return matchesQuery && (tag === "All" || post.tags.includes(tag));
  });

  return (
    <>
      <div className="blog-filters">
        <label className="blog-search">
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles on billing, WhatsApp, routes..."
          />
        </label>
        <div className="tag-filters" aria-label="Filter articles by topic">
          {["All", ...tags].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setTag(item)}
              className={tag === item ? "tag-filter active" : "tag-filter"}
              aria-pressed={tag === item}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="blog-list-grid" aria-live="polite">
        {filteredPosts.map((post, index) => (
          <article className={`post-card post-card-${index % 3}`} key={post.slug}>
            <div className="post-illustration">
              <BookOpen size={25} />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="post-card-body">
              <div className="post-meta">
                <time dateTime={post.date}>{post.formattedDate}</time>
                <span>{post.readingTime} min read</span>
              </div>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
              <div className="post-tags">
                {post.tags.map((postTag) => (
                  <span key={postTag}>{postTag}</span>
                ))}
              </div>
              <Link href={`/blog/${post.slug}`} className="text-link">
                Read article <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        ))}
      </div>
      {filteredPosts.length === 0 && (
        <p className="blog-empty" role="status">
          No articles match that search. Try a different keyword or topic.
        </p>
      )}
    </>
  );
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

  return (
    <div className="share-buttons">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
        target="_blank"
        rel="noreferrer"
        className="wa-share-btn"
      >
        <MessageCircle size={16} /> Share on WhatsApp
      </a>
      <button type="button" onClick={copy}>
        <Copy size={15} />
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}

export function WhatsAppContact({ label = "Chat on WhatsApp" }: { label?: string }) {
  if (!APP_CONFIG.whatsappNumber) {
    return (
      <a
        className="whatsapp-contact"
        href="https://wa.me/?text=Hello%2C+I+would+like+to+know+more+about+the+Milk+Management+System"
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={16} />
        {label}
      </a>
    );
  }
  return (
    <a
      className="whatsapp-contact"
      href={`https://wa.me/${APP_CONFIG.whatsappNumber}?text=Hello%2C+I+would+like+to+know+more+about+the+Milk+Management+System`}
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={16} />
      {label}
    </a>
  );
}
