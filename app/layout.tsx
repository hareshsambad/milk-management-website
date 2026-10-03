import type { Metadata, Viewport } from "next";
import Link from "@/components/static-link";
import { Inter, Plus_Jakarta_Sans, Noto_Sans_Devanagari, Noto_Sans_Gujarati } from "next/font/google";
import { Milk } from "lucide-react";
import { APP_CONFIG } from "@/config/app";
import { MobileNav, StickyDownloadBar } from "@/components/site-interactions";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap" });
const gujarati = Noto_Sans_Gujarati({ subsets: ["gujarati"], variable: "--font-gujarati", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(APP_CONFIG.siteUrl),
  title: { default: `${APP_CONFIG.appName} | Your milk business, in one simple app`, template: `%s | ${APP_CONFIG.appName}` },
  description: "A simple way for local milk distributors to organize customers, daily milk, bills, and payments.",
  applicationName: APP_CONFIG.appName,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${APP_CONFIG.appName} | Your milk business, in one simple app`,
    description: "Leave the notebook behind. Keep customers, daily milk, bills, and payments together.",
    type: "website",
    siteName: APP_CONFIG.appName,
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "Milk Management — clearer records for local milk distributors" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_CONFIG.appName} | Your milk business, in one simple app`,
    description: "Clearer customer, delivery, bill, and payment records for local milk distributors.",
    images: ["/og-default.png"],
  },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#fffbf5", width: "device-width", initialScale: 1 };

function Footer() {
  return <footer className="site-footer"><div className="container footer-main"><div className="footer-brand"><Link className="brand" href="/"><span className="brand-mark"><Milk size={19} /></span><span>milk<span className="brand-dot">.</span></span></Link><p>Simple records for the people who deliver every morning.</p></div><div className="footer-column"><b>Explore</b><Link href="/#features">Features</Link><Link href="/blog">Blog & guides</Link><Link href="/download">Download app</Link></div><div className="footer-column"><b>Company</b><Link href="/privacy">Privacy</Link><Link href="/#contact">Contact</Link><Link href="/#faq">FAQs</Link></div><div className="footer-note"><span>Made for local milk distributors.</span><p>A work in progress, built around the details of your day.</p></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {APP_CONFIG.appName}</span><span>Made with care for early mornings.</span></div></footer>;
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${inter.variable} ${jakarta.variable} ${devanagari.variable} ${gujarati.variable}`}><body><MobileNav />{children}<Footer /><StickyDownloadBar /></body></html>;
}
