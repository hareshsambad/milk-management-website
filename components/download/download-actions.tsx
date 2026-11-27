"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "@/components/static-link";
import { ArrowDownToLine, ArrowRight, Check, Copy, ExternalLink, MessageCircle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { APP_CONFIG } from "@/config/app";
import { trackDownload } from "@/lib/analytics";
import { useAppVersion } from "@/lib/use-app-version";

function notifyUrl(): string | null {
  if (!APP_CONFIG.whatsappNumber) return null;
  return `https://wa.me/${APP_CONFIG.whatsappNumber}?text=${encodeURIComponent("Hi, please let me know when Milk Management is available.")}`;
}

export function DownloadActions({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const versionInfo = useAppVersion();
  const available = versionInfo.isAvailable && Boolean(versionInfo.downloadUrl);
  const appUrl = APP_CONFIG.siteUrl.replace(/\/$/, "") + "/download";
  const shareUrl = available ? versionInfo.downloadUrl : appUrl;
  const notify = notifyUrl();

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Unable to copy the download link.", error);
      window.location.href = `mailto:?subject=${encodeURIComponent("DairyDesk Milk Management app")}&body=${encodeURIComponent(shareUrl)}`;
    }
  }

  return (
    <div className={`download-actions${compact ? " download-actions-compact" : ""}`}>
      {APP_CONFIG.playStoreUrl && (
        <a className="button button-primary" href={APP_CONFIG.playStoreUrl} target="_blank" rel="noreferrer">
          <ExternalLink size={17} /> Get it on Google Play
        </a>
      )}
      {available ? (
        <a
          className={`button ${APP_CONFIG.playStoreUrl ? "button-white" : "button-primary"}`}
          href={versionInfo.downloadUrl}
          download="DairyDesk_latest.apk"
          onClick={trackDownload}
        >
          <ArrowDownToLine size={18} />{" "}
          {APP_CONFIG.playStoreUrl
            ? "Direct APK download"
            : compact
            ? `Get Application (v${versionInfo.latestVersion})`
            : `Free APK Download · v${versionInfo.latestVersion}${versionInfo.apkSize ? ` (${versionInfo.apkSize})` : ""}`}
        </a>
      ) : (
        notify ? (
          <a className={`button ${compact ? "button-primary" : "button-white"}`} href={notify} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> Get notified on WhatsApp
          </a>
        ) : (
          <Link className={`button ${compact ? "button-primary" : "button-white"}`} href="/download#notify">
            <ArrowRight size={18} />
            {compact ? "Get notified" : "Get launch updates"}
          </Link>
        )
      )}
      {!compact && (
        <div className="download-share">
          <div className="qr-card">
            <QRCodeSVG
              value={shareUrl}
              size={104}
              level="M"
              bgColor="#ffffff"
              fgColor="#263754"
              title={available ? "QR code linking to the Android app download" : "QR code linking to the Milk Management download page"}
            />
            <span>{available ? "Scan to download APK" : "Scan to check availability"}</span>
          </div>
          <div className="share-options">
            <p>On desktop? Scan with phone or share via WhatsApp.</p>
            <a
              className="share-link"
              href={`https://wa.me/?text=${encodeURIComponent(`Download DairyDesk Milk Management APK (v${versionInfo.latestVersion}): ${shareUrl}`)}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> Share on WhatsApp
            </a>
            <button className="share-link" type="button" onClick={copyLink}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Link copied" : "Copy download link"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function subscribeToDeviceChange(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getDeviceType(): "android" | "ios" | "other" {
  const agent = navigator.userAgent;
  return /android/i.test(agent) ? "android" : /iPhone|iPad|iPod/i.test(agent) ? "ios" : "other";
}

export function DeviceNotice() {
  const device = useSyncExternalStore(subscribeToDeviceChange, getDeviceType, () => "other");
  const available = APP_CONFIG.apkAvailable && Boolean(APP_CONFIG.apkUrl);

  if (device === "android") return <p className="device-notice"><Check size={16} /> Android detected. {available ? "Your download is ready above." : "The Android app is not available yet."}</p>;
  if (device === "ios") return <p className="device-notice"><span aria-hidden="true">ⓘ</span> The iOS app is not available yet. Join the early-access list for updates.</p>;
  return <p className="device-notice"><span aria-hidden="true">ⓘ</span> On a phone, scan the QR code or open this page there to check availability.</p>;
}
