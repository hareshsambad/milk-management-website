import Image from "next/image";
import Link from "@/components/static-link";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  CirclePause,
  Clock3,
  CreditCard,
  ExternalLink,
  FileCheck,
  FileText,
  HeartHandshake,
  IndianRupee,
  Layers,
  LayoutDashboard,
  MessageCircle,
  MessageSquare,
  Milk,
  Receipt,
  Route,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { APP_CONFIG } from "@/config/app";
import { FEATURES } from "@/config/features";
import { formatBlogDate, getAllPosts } from "@/lib/blog";
import { DownloadActions } from "@/components/download/download-actions";
import {
  BillViewInteractive,
  EarlyAccessForm,
  FaqList,
  Reveal,
  ShowcaseTabs,
  WhatsAppContact,
  WhatsAppPreviewWidget,
} from "@/components/site-interactions";

const painPoints = [
  {
    icon: FileText,
    title: "Paper cards get misplaced or damaged.",
    text: "Rain, damp registers, torn cards, or unclear handwriting make verifying last month’s delivery history a daily hassle.",
  },
  {
    icon: Clock3,
    title: "Morning and evening entries add up.",
    text: "Managing variable daily quantities across 50 to 300+ customers requires tedious manual tallying at the end of every week.",
  },
  {
    icon: IndianRupee,
    title: "Calculator math leads to billing doubts.",
    text: "When a customer questions a ₹1,850 total because they recalled ₹1,500, finding the exact calculation should take seconds—not an argument.",
  },
  {
    icon: MessageSquare,
    title: "Customer communication is scattered.",
    text: "Making dozens of individual phone calls or dropping handwritten paper slips creates delivery delays and unpaid balances.",
  },
];

const steps = [
  {
    number: "01",
    title: "Add Customers & Set Milk Rates",
    text: "Organize customer names, contact numbers, morning/evening preferences, and agreed rates per liter.",
    icon: Users,
  },
  {
    number: "02",
    title: "Record Daily Milk & Pauses",
    text: "Log daily morning and evening liters rapidly on your phone or computer, with one-tap pause tracking for vacations.",
    icon: Milk,
  },
  {
    number: "03",
    title: "Review Bills & Dispatch on WhatsApp",
    text: "Inspect detailed invoices in Bill View, track payment status, and share verified bill summaries directly to customer WhatsApp.",
    icon: Send,
  },
];

const roleCards = [
  {
    icon: LayoutDashboard,
    title: "For Dairy Owners & Distributors",
    text: "Get complete visibility over total daily milk volume, customer accounts, pending invoices, and monthly cash flow.",
  },
  {
    icon: Route,
    title: "For Delivery Staff & Drivers",
    text: "A clean, sequence-friendly daily list designed for quick entries during busy morning and evening collection rounds.",
  },
  {
    icon: Smartphone,
    title: "For Customers & Households",
    text: "Clear, transparent WhatsApp bill summaries with exact dates, quantities, and rates—eliminating billing confusion.",
  },
];

const faqItems = [
  {
    question: "What is the Bill View feature and how does it help?",
    answer:
      "Bill View provides an organized invoice-level overview of customer billing. Instead of calculating sums on paper, you can see the unique bill ID (e.g. BILL-071), monthly billing period, total morning/evening liters, applied rate, total amount, and whether the bill is Paid, Pending, or Overdue.",
  },
  {
    question: "How does the WhatsApp messaging integration work?",
    answer:
      "Our WhatsApp integration is built on the official Meta WhatsApp Cloud API. From any customer's profile, you can review their bill summary and send a formatted notification directly to their WhatsApp phone number. Delivery is verifiable via official provider message IDs, ensuring real customer communication without unreliable third-party plugins.",
  },
  {
    question: "Does WhatsApp messaging require Meta Business configuration?",
    answer:
      "Yes. In a production environment, business-initiated messages outside the 24-hour customer window require a verified Meta Business Account, a registered WhatsApp phone number ID, and pre-approved messaging templates. Our backend handles token validation, phone normalization, and secure server-to-server Graph API requests.",
  },
  {
    question: "Can I manage morning and evening deliveries separately?",
    answer:
      "Yes. The system records morning and evening sessions independently, allowing different quantities per delivery session as well as scheduled pauses for customers who are away.",
  },
  {
    question: "Is Milk Management designed for mobile phones or computers?",
    answer:
      "Both. Distributors and owners can access the full admin dashboard from a desktop browser, while delivery rounds and collections are supported through the mobile application for field use.",
  },
  {
    question: "Can I try the system or request a demonstration?",
    answer:
      "Yes. Submit your details through our contact form or send a message on WhatsApp. Our team will arrange a walkthrough tailored to your customer count and delivery workflow.",
  },
];

function SectionIntro({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-intro">
      <span className="eyebrow">
        <span className="eyebrow-dot" />
        {label}
      </span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);
  const appAvailable = APP_CONFIG.apkAvailable && Boolean(APP_CONFIG.apkUrl);

  return (
    <main>
      {/* ====================================================================
          Hero Section (Modern Dark SaaS)
          ==================================================================== */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Smarter Dairy Business Management
            </span>

            <h1>
              Manage Your Dairy Business. <br />
              <span>Not Paperwork.</span>
            </h1>

            <p className="hero-lede">
              Track daily milk records, manage customer accounts, view bills in detail, and simplify customer communication with one easy-to-use dairy management platform.
            </p>

            <div className="hero-actions">
              <Link className="button button-primary" href="/features">
                Explore Features <ArrowRight size={16} />
              </Link>
              <Link className="button button-secondary" href="/#contact">
                Contact Us
              </Link>
              {appAvailable && <DownloadActions compact />}
            </div>

            <div className="hero-proof">
              <span className="proof-icon">
                <Check size={14} />
              </span>
              <span>Made for Indian milk distributors and collection centers</span>
              <span className="proof-separator" />
              <span>No made-up claims · Real operational software</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Dairy Management Dashboard Preview">
            <div className="hero-glass-glow" />

            {/* High-Fidelity Product UI Mockup */}
            <div className="hero-card-stack">
              <div className="hero-bill-card">
                <div className="hbc-header">
                  <div className="hbc-title">
                    <div className="hbc-icon-wrap">
                      <Receipt size={17} />
                    </div>
                    <div>
                      <b>Customer Account & Bill View</b>
                      <small>Rajesh Kumar · Jun 2026</small>
                    </div>
                  </div>
                  <span className="badge-paid">✓ Paid</span>
                </div>

                <div className="hbc-body">
                  <div className="hbc-row">
                    <span>Morning Milk</span>
                    <strong>42.5 Liters</strong>
                  </div>
                  <div className="hbc-row">
                    <span>Evening Milk</span>
                    <strong>22.5 Liters</strong>
                  </div>
                  <div className="hbc-row">
                    <span>Rate Applied</span>
                    <strong>₹60.00 / Liter</strong>
                  </div>
                  <div className="hbc-row">
                    <span>Due Date</span>
                    <strong>10-Jul-2026</strong>
                  </div>

                  <div className="hbc-total-box">
                    <div>
                      <small>Total Bill Amount</small>
                      <div className="hbc-total-amount">₹42,800</div>
                    </div>
                    <span className="bill-badge-id">BILL-071</span>
                  </div>
                </div>
              </div>

              {/* Floating WhatsApp Real Delivery Notification */}
              <div className="floating-wa-tag">
                <div className="fwa-icon">
                  <MessageCircle size={15} />
                </div>
                <div>
                  <b>WhatsApp Bill Delivered</b>
                  <small>Meta Cloud API · Provider Confirmed</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container hero-bottom">
          <span>BUILT AROUND YOUR EVERYDAY WORKFLOW</span>
          <div>
            <span>
              <Users size={14} /> Customer Records
            </span>
            <span>
              <Milk size={14} /> Daily Milk Entry
            </span>
            <span>
              <Receipt size={14} /> Bill View
            </span>
            <span>
              <MessageSquare size={14} /> WhatsApp Messaging
            </span>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Practical Value Section (Contrasting Light Rhythm)
          ==================================================================== */}
      <section className="section light-section" id="problem">
        <div className="container">
          <SectionIntro
            label="Why Digital Dairy Matters"
            title="Your day starts before dawn. Your records should work just as hard."
            text="Traditional paper notebooks and handwritten cards get lost, tear in the rain, and lead to stressful month-end calculations."
          />

          <Reveal className="pain-grid">
            {painPoints.map(({ icon: Icon, title, text }) => (
              <article className="pain-card" key={title}>
                <div className="pain-icon">
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </Reveal>

          {/* The Shift: Old Way vs One Connected Place */}
          <div className="shift-visual">
            <div className="old-way">
              <span className="mini-label">The Traditional Way</span>
              <h3>Scattered & Fragile</h3>
              <div className="old-items">
                <span className="old-item">
                  <BookOpen size={13} /> Paper Registers
                </span>
                <span className="old-item">
                  <IndianRupee size={13} /> Pocket Calculator
                </span>
                <span className="old-item">
                  <Smartphone size={13} /> Manual Phone Calls
                </span>
                <span className="old-item">
                  <FileText size={13} /> Loose Customer Cards
                </span>
              </div>
              <p>Entries lost between morning rounds and month-end reconciliations.</p>
            </div>

            <div className="shift-arrow">
              <ArrowRight size={22} />
            </div>

            <div className="new-way">
              <span className="mini-label">The Digital Way</span>
              <h3>One Connected Dairy Platform</h3>
              <p>Customer Directory · Daily Entries · Bill View · WhatsApp Delivery</p>
              <div className="new-way-status">
                <CheckCircle2 size={16} /> Accurate totals, clear invoices, and instant communication
              </div>
            </div>
          </div>

          <p className="example-note">
            Calculations and billing records shown reflect actual software logic without exaggerated claims.
          </p>
        </div>
      </section>

      {/* ====================================================================
          Dedicated Bill View Feature Showcase (Major New Feature)
          ==================================================================== */}
      <section className="section bill-view-section" id="billing">
        <div className="container bill-showcase-grid">
          <div className="bill-showcase-copy">
            <span className="eyebrow">
              <Sparkles size={13} />
              Newly Launched Feature
            </span>

            <h2>Every Bill, Clear and Easy to Review.</h2>

            <p>
              View customer billing information in an organized format, making it easier to review milk records, understand amounts, and keep track of customer transactions.
            </p>

            <div className="bill-feature-points">
              <div className="bf-point">
                <div className="bf-point-icon">
                  <Receipt size={17} />
                </div>
                <div>
                  <b>Structured Bill Numbers & Periods</b>
                  <p>
                    Every invoice is tagged with an auditable reference (e.g. BILL-071) and distinct billing cycle (Jun 2026).
                  </p>
                </div>
              </div>

              <div className="bf-point">
                <div className="bf-point-icon">
                  <CalendarCheck size={17} />
                </div>
                <div>
                  <b>Morning & Evening Quantity Auditing</b>
                  <p>
                    Inspect exact liters delivered across morning and evening sessions, plus any scheduled delivery pauses.
                  </p>
                </div>
              </div>

              <div className="bf-point">
                <div className="bf-point-icon">
                  <Wallet size={17} />
                </div>
                <div>
                  <b>Payment & Outstanding Balance Tracking</b>
                  <p>
                    Track Paid, Pending, and Overdue statuses in real time. Carried-forward balances are never silently lost.
                  </p>
                </div>
              </div>
            </div>

            <div className="hero-actions">
              <Link className="button button-primary" href="/features#billing">
                Explore Billing Features <ArrowRight size={15} />
              </Link>
              <Link className="button button-quiet" href="/blog/bill-view-dairy-management">
                Read Bill View Guide →
              </Link>
            </div>
          </div>

          {/* Interactive Bill View Widget */}
          <div className="bill-showcase-interactive">
            <BillViewInteractive />
          </div>
        </div>
      </section>

      {/* ====================================================================
          WhatsApp Messaging Integration Showcase (Major New Feature)
          ==================================================================== */}
      <section className="section whatsapp-section" id="whatsapp">
        <div className="container whatsapp-grid">
          {/* Interactive WhatsApp Chat Preview */}
          <div className="whatsapp-preview-wrapper">
            <WhatsAppPreviewWidget />
          </div>

          <div className="whatsapp-copy">
            <span className="wa-badge">
              <MessageSquare size={13} />
              Customer Communication
            </span>

            <h2>Bring Your Dairy Updates to WhatsApp.</h2>

            <p>
              Make customer communication more convenient by sharing relevant milk records, bill summaries, and payment updates directly through WhatsApp when supported by your configured messaging workflow.
            </p>

            <div className="whatsapp-workflow-steps">
              <div className="wa-step-item">
                <span className="wa-step-number">1</span>
                <div>
                  <b>Review the Finalized Bill</b>
                  <p>
                    Open the customer’s profile, verify the month’s liters, rate, and settlement status in Bill View.
                  </p>
                </div>
              </div>

              <div className="wa-step-item">
                <span className="wa-step-number">2</span>
                <div>
                  <b>One-Click WhatsApp Dispatch</b>
                  <p>
                    Click "Send WhatsApp Bill". The system formats an approved template with customer name, period, and rupee amount.
                  </p>
                </div>
              </div>

              <div className="wa-step-item">
                <span className="wa-step-number">3</span>
                <div>
                  <b>Official Meta Cloud API Delivery</b>
                  <p>
                    Sent server-to-server via Meta Graph API with valid provider IDs (wamid)—delivering directly to the customer's phone.
                  </p>
                </div>
              </div>
            </div>

            <div className="hero-actions">
              <Link className="button button-whatsapp" href="/features#whatsapp">
                Discover WhatsApp Integration <ArrowRight size={15} />
              </Link>
              <Link className="button button-quiet" href="/blog/whatsapp-integration-dairy-management">
                Read WhatsApp Integration Guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Featured Product Capabilities (Clean Grid)
          ==================================================================== */}
      <section className="section features-section" id="features">
        <div className="container">
          <SectionIntro
            label="Product Capabilities"
            title="Everything Needed to Run a Modern Dairy Route."
            text="From the first morning liter collected to the final month-end payment received, all features connect seamlessly."
          />

          <Reveal className="features-grid">
            {FEATURES.map(({ icon: Icon, title, text, status, badge }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon">
                  <Icon size={21} />
                </div>
                <div>
                  <h3>
                    <span>{title}</span>
                    {badge ? (
                      <span className="feature-badge">{badge}</span>
                    ) : status === "coming-soon" ? (
                      <span className="coming-badge">Coming Soon</span>
                    ) : null}
                  </h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </Reveal>

          <div style={{ textAlign: "center", marginTop: "44px" }}>
            <Link className="button button-secondary" href="/features">
              View Detailed Features Breakdown <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Real Application Screenshots Gallery
          ==================================================================== */}
      <section className="section showcase-section">
        <div className="container showcase-container">
          <div className="showcase-copy">
            <SectionIntro
              label="Real Interface Design"
              title="See How the Numbers Stay Connected."
              text="Tested in real dairy environments with clear typography, high contrast, and responsive controls."
            />
            <div style={{ marginBottom: "28px" }}>
              <Link className="text-link" href="/features">
                Explore All Product Features <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <ShowcaseTabs />
        </div>
      </section>

      {/* ====================================================================
          How It Works (Three-Step Routine)
          ==================================================================== */}
      <section className="section how-section" id="how">
        <div className="container">
          <SectionIntro
            label="How It Works"
            title="A Simple Routine for Every Morning."
            text="From customer onboarding to automated invoices, here is how the software fits into your everyday operation."
          />

          <Reveal className="steps-grid">
            {steps.map(({ icon: Icon, number, title, text }) => (
              <article className="step-card" key={number}>
                <div className="step-top">
                  <div className="step-icon">
                    <Icon size={21} />
                  </div>
                  <span className="step-number">{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ====================================================================
          Roles / Ecosystem Section
          ==================================================================== */}
      <section className="section" style={{ backgroundColor: "var(--bg-primary)" }}>
        <div className="container">
          <SectionIntro
            label="Designed for the Whole Team"
            title="Clarity for Owners, Staff, and Customers."
            text="A dairy business is a team effort. Clear records eliminate morning confusion and disputes."
          />

          <Reveal className="features-grid">
            {roleCards.map(({ icon: Icon, title, text }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon">
                  <Icon size={21} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ====================================================================
          Blog Preview Section (Featuring Newly Published Articles)
          ==================================================================== */}
      <section className="section blog-preview-section">
        <div className="container">
          <div className="blog-preview-heading">
            <div>
              <span className="eyebrow">
                <BookOpen size={13} />
                Guides & Resources
              </span>
              <h2>Practical Ideas for Dairy Owners.</h2>
            </div>
            <Link className="text-link" href="/blog">
              View all articles <ArrowRight size={16} />
            </Link>
          </div>

          <div className="post-grid">
            {posts.map((post, i) => (
              <article className="post-card" key={post.slug}>
                <div className="post-illustration">
                  <BookOpen size={24} />
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="post-card-body">
                  <div className="post-meta">
                    <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                    <span>{post.readingTime} min read</span>
                  </div>
                  <h3>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <div className="post-tags">
                    {post.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <Link href={`/blog/${post.slug}`} className="text-link">
                    Read article <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          Frequently Asked Questions (FAQ)
          ==================================================================== */}
      <section className="section faq-section" id="faq">
        <div className="container faq-layout">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Frequently Asked Questions
            </span>
            <h2>Common Questions About the System.</h2>
            <p>
              Learn about our billing architecture, WhatsApp configuration requirements, and mobile app support.
            </p>
            <div style={{ marginTop: "24px" }}>
              <WhatsAppContact label="Ask a question on WhatsApp" />
            </div>
          </div>

          <FaqList items={faqItems} />
        </div>
      </section>

      {/* ====================================================================
          Final Conversion Section & Early Access Contact Form
          ==================================================================== */}
      <section className="section contact-section" id="contact">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Get Started
            </span>
            <h2>Ready to Make Dairy Management Simpler?</h2>
            <p>
              Bring customer records, daily morning and evening transactions, billing, and WhatsApp messaging into one organized workflow.
            </p>

            <div className="contact-note">
              <CirclePause size={18} />
              <span>No spam. Your contact details are used solely to discuss your dairy setup.</span>
            </div>

            <div style={{ marginTop: "28px" }}>
              <WhatsAppContact label="Connect Directly on WhatsApp" />
            </div>
          </div>

          <EarlyAccessForm />
        </div>
      </section>
    </main>
  );
}
