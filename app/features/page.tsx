import type { Metadata } from "next";
import Link from "@/components/static-link";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarCheck,
  Check,
  CheckCircle2,
  CirclePause,
  Clock3,
  CreditCard,
  FileCheck,
  FileText,
  IndianRupee,
  Layers,
  LayoutDashboard,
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
import { FEATURES, FEATURE_CATEGORIES } from "@/config/features";
import {
  BillViewInteractive,
  WhatsAppContact,
  WhatsAppPreviewWidget,
} from "@/components/site-interactions";

export const metadata: Metadata = {
  title: "Product Features | Dairy Operations, Bill View & WhatsApp Delivery",
  description:
    "Explore the complete feature suite of Milk Management: customer directory, daily milk entry, automated Bill View invoices, and official Meta WhatsApp Cloud API delivery.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  const operationsFeatures = FEATURES.filter((f) => f.category === "Dairy Operations");
  const billingFeatures = FEATURES.filter((f) => f.category === "Billing and Payments");
  const communicationFeatures = FEATURES.filter((f) => f.category === "Customer Communication");
  const reportingFeatures = FEATURES.filter((f) => f.category === "Reporting and Insights");

  return (
    <main className="inner-page features-page">
      <div className="container">
        <Link href="/" className="back-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        {/* Hero Header */}
        <div className="section-intro" style={{ textAlign: "left", marginInline: 0, maxWidth: "780px" }}>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Complete Feature Overview
          </span>
          <h1>Every Tool You Need to Digitize Your Milk Route.</h1>
          <p>
            Designed specifically for local milk distributors, dairy collection centers, and dairy owners. Manage daily customer deliveries, audit period-based invoices with Bill View, and deliver bill summaries directly via WhatsApp.
          </p>
        </div>

        {/* Category Jump Navigation */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBlock: "32px 56px" }}>
          <a href="#operations" className="button button-secondary" style={{ fontSize: "13px" }}>
            Dairy Operations
          </a>
          <a href="#billing" className="button button-secondary" style={{ fontSize: "13px" }}>
            Billing & Invoicing
          </a>
          <a href="#whatsapp" className="button button-secondary" style={{ fontSize: "13px" }}>
            WhatsApp Communication
          </a>
          <a href="#reporting" className="button button-secondary" style={{ fontSize: "13px" }}>
            Reports & Insights
          </a>
        </div>

        {/* ====================================================================
            1. Dairy Operations
            ==================================================================== */}
        <section id="operations" style={{ marginBottom: "80px" }}>
          <div style={{ marginBottom: "28px" }}>
            <span className="eyebrow">Operations Suite</span>
            <h2>Dairy Operations & Daily Collections</h2>
            <p style={{ color: "var(--text-dark-muted)", maxWidth: "680px" }}>
              Keep daily milk entries accurate and swift during morning and evening rounds. Eliminate missed deliveries and unrecorded customer pauses.
            </p>
          </div>

          <div className="features-grid">
            {operationsFeatures.map(({ icon: Icon, title, text, status, badge }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon">
                  <Icon size={21} />
                </div>
                <div>
                  <h3>
                    <span>{title}</span>
                    {badge && <span className="feature-badge">{badge}</span>}
                  </h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ====================================================================
            2. Dedicated Bill View Deep Dive & Billing Suite
            ==================================================================== */}
        <section id="billing" style={{ marginBottom: "80px", scrollMarginTop: "90px" }}>
          <div style={{ marginBottom: "28px" }}>
            <span className="eyebrow">
              <Sparkles size={13} />
              Newly Launched Feature
            </span>
            <h2>Dedicated Bill View & Customer Invoicing</h2>
            <p style={{ color: "var(--text-dark-muted)", maxWidth: "680px" }}>
              A major upgrade to customer billing. Inspect month-by-month invoices with unique bill numbers, detailed quantity breakdowns, rates, due dates, and settlement tracking.
            </p>
          </div>

          {/* Interactive Bill View Widget in the Features Page */}
          <div style={{ marginBlock: "24px 44px" }}>
            <BillViewInteractive />
          </div>

          <div className="features-grid">
            {billingFeatures.map(({ icon: Icon, title, text, status, badge }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon">
                  <Icon size={21} />
                </div>
                <div>
                  <h3>
                    <span>{title}</span>
                    {badge && <span className="feature-badge">{badge}</span>}
                  </h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "24px" }}>
            <Link className="text-link" href="/blog/bill-view-dairy-management">
              Read the full Bill View article and workflows <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        {/* ====================================================================
            3. WhatsApp Integration Deep Dive
            ==================================================================== */}
        <section id="whatsapp" style={{ marginBottom: "80px", scrollMarginTop: "90px" }}>
          <div style={{ marginBottom: "28px" }}>
            <span className="wa-badge">
              <MessageSquare size={13} />
              Official Messaging Architecture
            </span>
            <h2>WhatsApp Customer Communication</h2>
            <p style={{ color: "var(--text-dark-muted)", maxWidth: "680px" }}>
              Share verified delivery summaries, monthly invoices, and payment receipts directly to your customer&apos;s WhatsApp using the official Meta WhatsApp Cloud API.
            </p>
          </div>

          <div style={{ marginBlock: "24px 44px" }}>
            <WhatsAppPreviewWidget />
          </div>

          <div className="features-grid">
            {communicationFeatures.map(({ icon: Icon, title, text, status, badge }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon">
                  <Icon size={21} />
                </div>
                <div>
                  <h3>
                    <span>{title}</span>
                    {badge && <span className="feature-badge">{badge}</span>}
                  </h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "24px" }}>
            <Link className="text-link" href="/blog/whatsapp-integration-dairy-management">
              Read the WhatsApp integration setup and messaging policy guide <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        {/* ====================================================================
            4. Reporting and Insights
            ==================================================================== */}
        <section id="reporting" style={{ marginBottom: "80px" }}>
          <div style={{ marginBottom: "28px" }}>
            <span className="eyebrow">Business Intelligence</span>
            <h2>Reporting, Routes & Growth Insights</h2>
            <p style={{ color: "var(--text-dark-muted)", maxWidth: "680px" }}>
              Understand your distribution performance, total liters collected across routes, and monthly cash flow patterns.
            </p>
          </div>

          <div className="features-grid">
            {reportingFeatures.map(({ icon: Icon, title, text, status, badge }) => (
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
          </div>
        </section>

        {/* ====================================================================
            CTA Section
            ==================================================================== */}
        <section
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-dark)",
            borderRadius: "20px",
            padding: "48px 36px",
            textAlign: "center",
          }}
        >
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Get Started Today
          </span>
          <h2 style={{ fontSize: "32px", marginTop: "12px", color: "#FFFFFF" }}>
            Ready to Upgrade Your Milk Management?
          </h2>
          <p
            style={{
              color: "var(--text-dark-muted)",
              maxWidth: "540px",
              margin: "12px auto 28px",
            }}
          >
            Connect with our team to explore a demonstration customized to your delivery routes and customer count.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
            <Link className="button button-primary" href="/#contact">
              Request a Demo <ArrowRight size={16} />
            </Link>
            <WhatsAppContact label="Message Our Team on WhatsApp" />
          </div>
        </section>
      </div>
    </main>
  );
}
