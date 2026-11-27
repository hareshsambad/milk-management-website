import Link from "@/components/static-link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  Download,
  IndianRupee,
  MessageCircle,
  MessageSquare,
  Milk,
  Receipt,
  Send,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import { APP_CONFIG } from "@/config/app";
import { DownloadActions } from "@/components/download/download-actions";
import {
  EarlyAccessForm,
  HeroDownloadButton,
  Reveal,
  WhatsAppContact,
} from "@/components/site-interactions";

const coreCapabilities = [
  {
    icon: Milk,
    title: "Daily Milk Collection & Pauses",
    text: "Fast morning and evening delivery entries on phone or computer. One-tap tracking for customers on pause or vacation.",
    badge: "Daily Entry",
  },
  {
    icon: Receipt,
    title: "Itemized Bill View & Tracking",
    text: "Review complete customer invoices: date breakdown, morning/evening liters, rate applied, dues, and payment statuses.",
    badge: "Bill View",
  },
  {
    icon: MessageSquare,
    title: "Verified WhatsApp Messaging",
    text: "Send bill summaries directly to customer WhatsApp phones via official Meta Cloud API with provider delivery proofs.",
    badge: "Meta WhatsApp API",
  },
];

const routineSteps = [
  {
    number: "01",
    title: "Add Customers & Set Rates",
    text: "Organize customer names, contact numbers, delivery preferences, and agreed rates per liter.",
    icon: Users,
  },
  {
    number: "02",
    title: "Record Morning & Evening Milk",
    text: "Log daily collection rapidly during delivery rounds with automatic volume and balance calculations.",
    icon: Milk,
  },
  {
    number: "03",
    title: "Review Bills & Share on WhatsApp",
    text: "Inspect invoices in Bill View, settle cash/UPI payments, and dispatch verified bill receipts on WhatsApp.",
    icon: Send,
  },
];

function SectionHeader({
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
  return (
    <main>
      {/* ====================================================================
          Hero Section (Punchy, Clean, High Contrast)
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
              Track daily milk records, manage customer accounts, view bills in detail, and simplify WhatsApp delivery with one easy-to-use platform.
            </p>

            <div className="hero-actions">
              <HeroDownloadButton />
              <Link className="button button-secondary" href="/features">
                Explore Features <ArrowRight size={16} />
              </Link>
            </div>

            <div className="hero-proof">
              <span className="proof-icon">
                <Check size={14} />
              </span>
              <span>Made for Indian milk distributors & collection centers</span>
              <span className="proof-separator" />
              <span>Real operational software</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Dairy Management Dashboard Preview">
            <div className="hero-glass-glow" />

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
          Core Capabilities (3 Crisp Cards - No Fluff)
          ==================================================================== */}
      <section className="section" id="capabilities">
        <div className="container">
          <SectionHeader
            label="Product Capabilities"
            title="Everything Needed to Run a Modern Dairy Route."
            text="Designed to replace misplaced paper registers and handwritten slips with dependable digital records."
          />

          <Reveal className="features-grid">
            {coreCapabilities.map(({ icon: Icon, title, text, badge }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon">
                  <Icon size={21} />
                </div>
                <div>
                  <h3>
                    <span>{title}</span>
                    <span className="feature-badge">{badge}</span>
                  </h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </Reveal>

          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <Link className="button button-secondary" href="/features">
              Explore All Detailed Features & Bill View <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
          How It Works (Three-Step Routine)
          ==================================================================== */}
      <section className="section how-section" id="how">
        <div className="container">
          <SectionHeader
            label="How It Works"
            title="A Simple Routine for Every Morning & Evening."
            text="From onboarding customers to automated monthly bills, here is how the software fits your routine."
          />

          <Reveal className="steps-grid">
            {routineSteps.map(({ icon: Icon, number, title, text }) => (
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
          Fast Download & QR Callout Box (Clean & Focused)
          ==================================================================== */}
      <section className="section download-home-section" id="download">
        <div className="container">
          <div className="download-cta-box">
            <span className="eyebrow">
              <Smartphone size={15} />
              Android Mobile App · Free Download
            </span>
            <h2>Ready to Digitize Your Dairy?</h2>
            <p>
              Get DairyDesk directly on your Android phone. Fast morning milk entries, offline support on routes, and instant Over-The-Air (OTA) updates.
            </p>

            <div style={{ marginTop: "20px" }}>
              <DownloadActions />
            </div>

            <p className="download-cta-note">
              <Link href="/download" className="text-link">
                View 5-step installation guide & requirements <ArrowRight size={14} />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Conversion & Contact Section
          ==================================================================== */}
      <section className="section contact-section" id="contact">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Contact & Walkthrough
            </span>
            <h2>Have Questions or Need a Demonstration?</h2>
            <p>
              We are actively onboarding milk distributors and collection centers. Reach out directly on WhatsApp or submit your details.
            </p>

            <div style={{ marginTop: "24px" }}>
              <WhatsAppContact label="Connect Directly on WhatsApp" />
            </div>
          </div>

          <EarlyAccessForm />
        </div>
      </section>
    </main>
  );
}
