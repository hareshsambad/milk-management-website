import type { Metadata } from "next";
import Link from "@/components/static-link";
import { AlertCircle, ArrowLeft, Check, Download, HelpCircle, ShieldCheck, Smartphone } from "lucide-react";
import { APP_CONFIG } from "@/config/app";
import { DeviceNotice, DownloadActions } from "@/components/download/download-actions";
import { FaqList, WhatsAppContact } from "@/components/site-interactions";

export const metadata: Metadata = {
  title: "Download the Android app",
  description: "Check Milk Management app availability, Android requirements, and simple installation guidance.",
  alternates: { canonical: "/download" },
};

const installSteps = [
  ["Tap Download", "When a release is available, tap the download button on this page."],
  ["Open the downloaded file", "Find the APK in your phone’s Downloads folder and tap it."],
  ["Allow installation if asked", "Android may ask you to allow your browser to install this file. Only continue if you trust where you got it."],
  ["Install, then open", "Review the prompt, tap Install, and open the app after installation finishes."],
  ["Set up your business", "Follow the app’s sign-up steps and add your first customer."],
];

const helpItems = [
  { question: "The app is not installing", answer: "Check that your phone has enough free space and that the APK finished downloading. Try downloading the file again from the official link on this page." },
  { question: "Android says there is a parse error", answer: "The file may be incomplete or your Android version may not be supported. Confirm the minimum Android version above and download the file again." },
  { question: "Play Protect shows a warning", answer: "Android may show a warning for apps installed outside Google Play. Do not ignore warnings automatically. Only install an APK from the official link, and review the release details and checksum when provided." },
  { question: "There is not enough storage", answer: "Free some space on your phone, then retry the installation. The expected app file size will be shown here once a release is published." },
];

export default function DownloadPage() {
  const available = APP_CONFIG.apkAvailable && Boolean(APP_CONFIG.apkUrl);

  return <main className="inner-page download-page">
    <div className="container">
      <Link href="/" className="back-link"><ArrowLeft size={16} /> Back home</Link>
      <div className="download-hero">
        <div className="download-intro"><span className="eyebrow"><Smartphone size={15} /> ANDROID APP</span><h1>Milk work,<br /><span>made lighter.</span></h1><p>One simple place for customers, daily milk, bills, and payments.</p><DeviceNotice /></div>
        <div className="download-card" id="download"><span id="notify" /><div className="download-card-icon"><Download size={24} /></div><span className="mini-label">MILK MANAGEMENT · ANDROID</span><h2>{available ? "Download the app" : "The app is coming soon"}</h2><p>{available ? "Your Android download is ready. Check the version and requirements before installing." : "The Android app is still being prepared. We’ll share the download link here when it is ready."}</p><DownloadActions />
          <div className="download-meta"><span>Version <b>{APP_CONFIG.version}</b></span>{APP_CONFIG.fileSize && <span>File size <b>{APP_CONFIG.fileSize}</b></span>}<span>{APP_CONFIG.minAndroid}</span>{APP_CONFIG.releaseDate && <span>Released <b>{APP_CONFIG.releaseDate}</b></span>}</div>
          {!available && <Link className="download-notify-link" href="/#contact">Register your interest <span>→</span></Link>}
        </div>
      </div>
      {APP_CONFIG.playStoreUrl && <p className="store-note">Google Play is the recommended way to install. Direct APK download is available as an alternative.</p>}
      <section className="install-section"><div className="section-intro"><span className="eyebrow">WHEN THE APP IS AVAILABLE</span><h2>Five simple steps.</h2><p>These steps apply to installing an Android APK from outside the Play Store.</p></div><ol className="install-grid">{installSteps.map(([title, text], index) => <li className="install-step" key={title}><span className="install-number">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div>{index < installSteps.length - 1 && <Check className="install-check" size={17} />}</li>)}</ol></section>
      <section className="safety-card"><span className="safety-icon"><ShieldCheck size={22} /></span><div><h2>Is it safe?</h2><p>Android warns about some apps installed from outside Google Play because it cannot verify them through the Play Store. That warning is a reason to check the source carefully—not a reason to install an unknown file. Use only the official download link, review each release, and ask for help if anything looks unexpected.</p>{APP_CONFIG.sha256 && <p className="checksum"><b>SHA-256:</b> <code>{APP_CONFIG.sha256}</code></p>}</div></section>
      {APP_CONFIG.releaseNotes.length > 0 && <section className="release-notes"><span className="eyebrow">LATEST RELEASE · {APP_CONFIG.version}</span><h2>What’s new</h2><ul>{APP_CONFIG.releaseNotes.map((note) => <li key={note}><Check size={16} />{note}</li>)}</ul></section>}
      <section className="troubleshooting"><div className="troubleshooting-heading"><span className="help-icon"><HelpCircle size={22} /></span><div><span className="eyebrow">NEED A HAND?</span><h2>Quick troubleshooting.</h2></div></div><FaqList items={helpItems} /></section>
      <div className="download-help"><AlertCircle size={19} /><p>Still stuck? <Link href="/#contact">Get in touch</Link> and include your phone model and the message you see.</p><WhatsAppContact /></div>
    </div>
  </main>;
}
