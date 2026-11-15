import type { Metadata, Viewport } from "next";
import Link from "@/components/static-link";
import { Inter, Plus_Jakarta_Sans, Noto_Sans_Devanagari, Noto_Sans_Gujarati } from "next/font/google";
import { Check, MessageSquare, Milk, Receipt, ShieldCheck } from "lucide-react";
import { APP_CONFIG } from "@/config/app";
import { MobileNav, StickyDownloadBar } from "@/components/site-interactions";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap" });
const gujarati = Noto_Sans_Gujarati({ subsets: ["gujarati"], variable: "--font-gujarati", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(APP_CONFIG.siteUrl),
  title: {
    default: "Milk Management System | Modern Dairy Management, Bill View & WhatsApp Delivery",
    template: `%s | ${APP_CONFIG.appName}`,
  },
  description:
    "Manage daily milk collection, customer accounts, and monthly billing with real-time Bill View and Meta WhatsApp Cloud API messaging.",
  applicationName: APP_CONFIG.appName,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Milk Management System | Modern Dairy Management, Bill View & WhatsApp Delivery",
    description:
      "Digitize your dairy operations: organize customers, daily morning & evening entries, review invoices with Bill View, and deliver bill summaries on WhatsApp.",
    type: "website",
    siteName: APP_CONFIG.appName,
    images: [
      {
        url: "/images/bill-view-showcase.png",
        width: 1200,
        height: 630,
        alt: "Milk Management System — Bill View and WhatsApp Integration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Milk Management System | Modern Dairy Management & Billing",
    description:
      "Practical dairy software for milk distributors and collection centers with Bill View and WhatsApp integration.",
    images: ["/images/bill-view-showcase.png"],
  },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0B1512",
  width: "device-width",
  initialScale: 1,
};

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand" href="/">
            <span className="brand-mark">
              <Milk size={20} />
            </span>
            <span className="brand-text">
              Milk<span className="brand-accent">Desk</span>
            </span>
          </Link>
          <p>
            Reliable, easy-to-use digital platform for milk distributors, small dairies, and collection centers.
          </p>
        </div>

        <div className="footer-column">
          <b>Product Capabilities</b>
          <Link href="/features">All Features</Link>
          <Link href="/features#billing">Bill View Showcase</Link>
          <Link href="/features#whatsapp">WhatsApp Integration</Link>
          <Link href="/#how">How It Works</Link>
          <Link href="/download">Android Application</Link>
          <Link href="/admin" className="text-emerald-400 font-medium">Admin Portal</Link>
        </div>

        <div className="footer-column">
          <b>Resources & Guides</b>
          <Link href="/blog">Blog & Updates</Link>
          <Link href="/blog/bill-view-dairy-management">Introducing Bill View</Link>
          <Link href="/blog/whatsapp-integration-dairy-management">WhatsApp Guide</Link>
          <Link href="/privacy">Privacy Notice</Link>
          <Link href="/#faq">Frequently Asked Questions</Link>
        </div>

        <div className="footer-note">
          <span>Built for Everyday Dairy Operations</span>
          <p>
            Designed to replace paper registers and handwritten milk cards with dependable digital records and instant customer updates.
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {APP_CONFIG.appName}. All rights reserved.</span>
        <span>Built for dairy owners and local distributors across India.</span>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${devanagari.variable} ${gujarati.variable}`}
    >
      <body>
        <MobileNav />
        {children}
        <Footer />
        <StickyDownloadBar />
      </body>
    </html>
  );
}
