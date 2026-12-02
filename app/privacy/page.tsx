import type { Metadata } from "next";
import Link from "@/components/static-link";
import { ArrowLeft } from "lucide-react";
import { APP_CONFIG } from "@/config/app";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for DairyDesk Milk Management mobile application and website by Haresh Sambad.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="inner-page simple-page">
      <div className="container">
        <Link href="/" className="back-link">
          <ArrowLeft size={16} /> Back home
        </Link>

        <div className="simple-content">
          <span className="eyebrow">PRIVACY POLICY · UPDATED 02-12-2026</span>
          <h1>Privacy Policy for {APP_CONFIG.appName}</h1>
          <p>
            This Privacy Policy describes how <strong>Haresh Sambad</strong>{" "}
            (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects,
            uses, and protects information when you use the{" "}
            <strong>{APP_CONFIG.appName}</strong> Android/mobile application
            (package <code>com.dairydesk.management</code>) and our website at{" "}
            {APP_CONFIG.siteUrl}.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            To provide dairy accounting, billing, and receipt delivery features,
            the app collects the following information that you provide:
          </p>
          <ul>
            <li>
              <strong>Account Information:</strong> Your first and last name,
              email address, dairy name, optional phone number, and encrypted
              login credentials.
            </li>
            <li>
              <strong>Customer &amp; Ledger Records:</strong> Customer names,
              customer numbers, phone numbers, daily milk collection quantities
              and rates, payment entries, and dairy settings entered by you.
            </li>
            <li>
              <strong>Images &amp; Media:</strong> Photos selected from your
              gallery or camera when scanning milk cards (OCR) or uploading your
              payment QR code.
            </li>
            <li>
              <strong>Subscription &amp; Payment Information:</strong>{" "}
              Subscription plan selections and Razorpay payment verification IDs
              when upgrading plans. Sensitive card, UPI, or bank details are
              processed directly by Razorpay and are not stored on our servers.
            </li>
            <li>
              <strong>Messaging Logs:</strong> Recipient phone numbers and
              delivery status logs when you send daily milk receipts or monthly
              bills via WhatsApp.
            </li>
          </ul>

          <h2>2. How We Use Information</h2>
          <p>Your information is used strictly to:</p>
          <ul>
            <li>Authenticate your account and sync your dairy records across sessions.</li>
            <li>Calculate daily collections, customer balances, and monthly bills/PDFs.</li>
            <li>Process subscription plan payments via Razorpay.</li>
            <li>Deliver customer receipts and bill summaries via WhatsApp when triggered by you.</li>
            <li>Provide customer support and protect account security.</li>
          </ul>
          <p>
            We do <strong>not</strong> sell your personal or customer data, and we
            do not run third-party advertising SDKs in the app.
          </p>

          <h2>3. Data Sharing &amp; Third-Party Services</h2>
          <p>
            Data is transmitted only to our secure backend API and trusted service
            providers strictly needed to operate app features:
          </p>
          <ul>
            <li>
              <strong>Razorpay:</strong> Used to process subscription payments.
            </li>
            <li>
              <strong>Meta WhatsApp Cloud API:</strong> Used to send milk delivery
              receipts and bills requested by you.
            </li>
          </ul>
          <p>
            These providers handle data under their own privacy policies and
            security standards.
          </p>

          <h2>4. Data Security</h2>
          <p>
            All communication between the {APP_CONFIG.appName} app and our servers
            is encrypted in transit using HTTPS/TLS. Passwords are stored using
            one-way cryptographic hashing.
          </p>

          <h2>5. Data Retention &amp; Account Deletion</h2>
          <p>
            We keep your account and dairy records for as long as your account is
            active. You may request deletion of your account and associated data
            at any time by following the instructions on our{" "}
            <Link href="/delete-account">Account Deletion page</Link> or by
            emailing{" "}
            <a href="mailto:yashpatoliya05@gmail.com">
              yashpatoliya05@gmail.com
            </a>
            .
          </p>

          <h2>6. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or your data, please
            contact:
          </p>
          <ul>
            <li>
              <strong>Developer:</strong> Haresh Sambad
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:yashpatoliya05@gmail.com">
                yashpatoliya05@gmail.com
              </a>
            </li>
          </ul>

          <p className="privacy-footnote">Website: {APP_CONFIG.siteUrl}</p>
        </div>
      </div>
    </main>
  );
}
