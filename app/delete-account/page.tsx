import type { Metadata } from "next";
import Link from "@/components/static-link";
import { ArrowLeft } from "lucide-react";
import { APP_CONFIG } from "@/config/app";

export const metadata: Metadata = {
  title: "Delete Account & Data",
  description:
    "How to request account and data deletion for DairyDesk Milk Management by Haresh Sambad.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccountPage() {
  return (
    <main className="inner-page simple-page">
      <div className="container">
        <Link href="/" className="back-link">
          <ArrowLeft size={16} /> Back home
        </Link>

        <div className="simple-content">
          <span className="eyebrow">ACCOUNT DELETION · UPDATED 02-12-2026</span>
          <h1>Request Account Deletion – {APP_CONFIG.appName}</h1>
          <p>
            This page explains how users of{" "}
            <strong>{APP_CONFIG.appName}</strong> (developed by{" "}
            <strong>Haresh Sambad</strong>, Google Play package{" "}
            <code>com.dairydesk.management</code>) can request permanent
            deletion of their account and associated data.
          </p>

          <h2>Steps to Request Account Deletion</h2>
          <ol>
            <li>
              Send an email from your registered email address to{" "}
              <a href="mailto:yashpatoliya05@gmail.com?subject=Delete%20Account%20-%20DairyDesk">
                <strong>yashpatoliya05@gmail.com</strong>
              </a>{" "}
              with the subject line:{" "}
              <code>Delete Account - DairyDesk</code>.
            </li>
            <li>
              Include your <strong>registered email address</strong> and{" "}
              <strong>dairy name</strong> in the email so we can verify account
              ownership. (You can also contact support on WhatsApp at{" "}
              <strong>+91 76005 79310</strong> from your registered phone
              number.)
            </li>
            <li>
              Once verified, we will permanently delete your account and
              associated dairy data within <strong>7 business days</strong> and
              send a confirmation email.
            </li>
          </ol>

          <h2>Data That Is Permanently Deleted</h2>
          <p>When your account deletion request is completed, we delete:</p>
          <ul>
            <li>
              Your user account profile (name, email address, phone number, and
              authentication credentials)
            </li>
            <li>Your dairy profile and app settings</li>
            <li>All customer profiles and customer phone numbers you added</li>
            <li>All daily milk collection entries and customer payment ledgers</li>
            <li>WhatsApp receipt delivery logs linked to your account</li>
          </ul>

          <h2>Data Retained &amp; Retention Period</h2>
          <ul>
            <li>
              <strong>Subscription Payment &amp; Tax Records:</strong> If you
              purchased a paid subscription plan via Razorpay, transaction IDs,
              order amounts, and invoice records are retained for up to{" "}
              <strong>8 years</strong> solely to comply with Indian tax, GST,
              and financial accounting regulations.
            </li>
            <li>
              <strong>Encrypted Backups:</strong> Deleted records may remain in
              encrypted automated database backups until those backups rotate
              out and are permanently purged within <strong>30 days</strong>.
            </li>
          </ul>

          <h2>Contact for Privacy &amp; Deletion Requests</h2>
          <p>
            <strong>Developer:</strong> Haresh Sambad
            <br />
            <strong>Email:</strong>{" "}
            <a href="mailto:yashpatoliya05@gmail.com">
              yashpatoliya05@gmail.com
            </a>
          </p>

          <p className="privacy-footnote">
            See also our <Link href="/privacy">Privacy Policy</Link> ·{" "}
            {APP_CONFIG.siteUrl}
          </p>
        </div>
      </div>
    </main>
  );
}
