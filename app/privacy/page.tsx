import type { Metadata } from "next";
import Link from "@/components/static-link";
import { ArrowLeft } from "lucide-react";
import { APP_CONFIG } from "@/config/app";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Milk Management handles information shared through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <main className="inner-page simple-page"><div className="container"><Link href="/" className="back-link"><ArrowLeft size={16} /> Back home</Link><div className="simple-content"><span className="eyebrow">PRIVACY · LAST UPDATED 03-10-2026</span><h1>Your details deserve care.</h1><p>This website introduces Milk Management, an app that is still being prepared. This page describes information shared through this website. It does not replace a privacy notice for the mobile app, which will be published before the app is released.</p><h2>Information you choose to share</h2><p>If you submit the early-access form, it asks for your name, phone or WhatsApp number, customer range, and city. At present, the form is not connected to a submission service. If a form endpoint is configured, submissions will be sent to that service so we can respond to your request.</p><h2>How it is used</h2><p>Details you provide are intended to respond to your early-access request and share relevant app availability updates. They are not sold. We do not run advertising or analytics on this website.</p><h2>Third-party links</h2><p>Links to services such as WhatsApp or an app host are operated by those services. Their own privacy policies apply when you visit or use them.</p><h2>Your choices</h2><p>You can choose not to submit the form. If you have sent a request and want to ask about it, contact us using the configured contact option when one is published.</p><h2>Contact</h2><p>No dedicated privacy contact has been configured yet. We will update this page with contact details before collecting early-access submissions.</p><p className="privacy-footnote">Website: {APP_CONFIG.siteUrl}</p></div></div></main>;
}
