import Link from "@/components/static-link";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  CirclePause,
  ClipboardList,
  Clock3,
  CreditCard,
  FileText,
  HeartHandshake,
  IndianRupee,
  Milk,
  PackageCheck,
  Route,
  ShieldCheck,
  Smartphone,
  Users,
  Wallet,
} from "lucide-react";
import { APP_CONFIG } from "@/config/app";
import { FEATURES } from "@/config/features";
import { formatBlogDate, getAllPosts } from "@/lib/blog";
import { DownloadActions } from "@/components/download/download-actions";
import { EarlyAccessForm, FaqList, Reveal, ShowcaseTabs, WhatsAppContact } from "@/components/site-interactions";

const painPoints = [
  { icon: FileText, title: "The card goes missing.", text: "A damp page, unclear handwriting, or last month’s notebook can turn one simple question into a search." },
  { icon: Clock3, title: "The day gets longer.", text: "Morning and evening quantities for every home are hard to keep straight as your route grows." },
  { icon: IndianRupee, title: "The numbers do not match.", text: "A bill says ₹1,850. You remember ₹1,500 paid. Finding the ₹350 balance should not take a calculator and a call." },
  { icon: HeartHandshake, title: "Good customers deserve clarity.", text: "When neither side can see the same delivery and payment history, even an honest mistake can feel like a dispute." },
];

const steps = [
  { icon: Users, number: "01", title: "Add your customers", text: "Keep each customer’s details and delivery preferences together." },
  { icon: Milk, number: "02", title: "Record daily milk", text: "Mark morning and evening quantities, including a day off." },
  { icon: FileText, number: "03", title: "Prepare the bill", text: "Use the saved entries and your milk rates to keep billing clear." },
  { icon: Wallet, number: "04", title: "Record payments", text: "See what was billed, what was paid, and what remains." },
];

const roleCards = [
  { icon: ClipboardList, title: "For the owner", text: "A clearer view of customers, delivery, bills, and outstanding amounts." },
  { icon: Route, title: "For delivery staff", text: "A straightforward daily list, arranged around the way your deliveries run." },
  { icon: Smartphone, title: "For customers", text: "A shared reference for milk received, bills, payments, and balance." },
];

const faqItems = [
  { question: "Is Milk Management free?", answer: "Pricing has not been announced yet. Early users will get priority when plans are shared." },
  { question: "Does it work on iPhone?", answer: "The first planned release is for Android. An iOS release has not been announced; join the early-access list for updates." },
  { question: "Do my customers need the app?", answer: "The customer experience is still being finalized. We will share the exact requirements before release." },
  { question: "What if I make a wrong entry?", answer: "Corrections should be clear and accountable. The final correction flow is still being prepared; payment history should never be silently erased." },
  { question: "Is my data safe?", answer: "The app is still in preparation. The goal is to keep each business’s records private and protected; detailed security information will be published before launch." },
  { question: "Can I use it for 500 customers?", answer: "Capacity has not yet been published. Tell us about your route so we can include your needs in early-access planning." },
  { question: "Will it support Gujarati or Hindi?", answer: "Language support is being considered. English is the first planned website language; share which language would help your team." },
];

function SectionIntro({ label, title, text }: { label: string; title: string; text?: string }) {
  return <div className="section-intro"><span className="eyebrow">{label}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);
  const appAvailable = APP_CONFIG.apkAvailable && Boolean(APP_CONFIG.apkUrl);

  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" />A calmer way to run your milk route</div>
              <h1>Your milk business,<br /><span>without the notebook.</span></h1>
              <p className="hero-lede">Keep customers, daily milk, bills, and payments in one simple place—made for the people who deliver every morning.</p>
              <div className="hero-actions"><DownloadActions compact /><a className="button button-quiet" href="#how">See how it works <ArrowDown size={17} /></a></div>
              <div className="hero-proof"><span className="proof-icon"><Check size={15} /></span><span>Made for local milk distributors</span><span className="proof-separator" />No made-up promises. Just clearer records.</div>
            </div>
            <div className="hero-art" aria-label="Illustration of a milk delivery management app">
              <div className="hero-sun" />
              <div className="floating-note note-left"><span className="note-check"><Check size={14} /></span><span><b>Morning round</b><small>Entries in one place</small></span></div>
              <div className="phone-frame hero-phone">
                <div className="phone-speaker" />
                <div className="phone-screen">
                  <div className="phone-top"><span>Good morning, Raj</span><span className="avatar">R</span></div>
                  <div className="phone-date">EXAMPLE · DAILY DELIVERY</div>
                  <div className="phone-title">Daily milk entry</div>
                  <div className="entry-row"><span className="customer-avatar blue">A</span><span className="entry-name"><b>Amit Patel</b><small>Route 01 · Morning</small></span><strong>2 L</strong><Check className="entry-check" size={17} /></div>
                  <div className="entry-row"><span className="customer-avatar peach">J</span><span className="entry-name"><b>Jay Mehta</b><small>Route 01 · Morning</small></span><strong>1 L</strong><Check className="entry-check" size={17} /></div>
                  <div className="entry-row"><span className="customer-avatar mint">M</span><span className="entry-name"><b>Mehul Shah</b><small>Route 02 · Morning</small></span><span className="skip-pill">Paused</span></div>
                  <div className="phone-summary"><span>Today’s entries</span><b>2 recorded</b></div>
                  <div className="phone-tabbar"><span>⌂<small>Home</small></span><span className="tab-active">▤<small>Entries</small></span><span>₹<small>Bills</small></span><span>⋯<small>More</small></span></div>
                </div>
              </div>
              <div className="floating-note note-right"><span className="balance-symbol">₹</span><span><b>Balance at a glance</b><small>Bill − paid = balance</small></span></div>
              <div className="hero-decoration decor-star">✳</div><div className="hero-decoration decor-spark">✦</div>
            </div>
          </div>
          <div className="hero-bottom container"><span>BUILT AROUND YOUR DAILY ROUTINE</span><div><span><Users size={15} /> Customers</span><span><Milk size={15} /> Daily entries</span><span><CreditCard size={15} /> Bills & payments</span></div></div>
        </section>

        <section className="section problem-section" id="problem">
          <div className="container">
            <SectionIntro label="Sound familiar?" title="Your work is already demanding enough." text="The business runs on care and consistency. The record-keeping should help—not slow you down." />
            <Reveal className="pain-grid">{painPoints.map(({ icon: Icon, title, text }, i) => <article className={`pain-card reveal-delay-${i}`} key={title}><span className={`pain-icon pain-${i}`}><Icon size={21} /></span><h3>{title}</h3><p>{text}</p></article>)}</Reveal>
            <p className="example-note">Every example here is illustrative—not a customer testimonial or a performance claim.</p>
          </div>
        </section>

        <section className="section shift-section">
          <div className="container">
            <SectionIntro label="A simpler system" title="Less switching. More knowing." text="Your customer details, delivery notes, bills, and payments belong together." />
            <div className="shift-visual">
              <div className="old-way"><span className="mini-label">THE OLD WAY</span><div className="old-items"><span className="old-item"><BookOpen />Notebook</span><span className="old-item"><IndianRupee />Calculator</span><span className="old-item"><Smartphone />Messages</span><span className="old-item"><FileText />Loose bills</span></div><p>Information scattered across the day.</p></div>
              <div className="shift-arrow"><ArrowRight size={23} /></div>
              <div className="new-way"><div className="new-way-icon"><Milk size={25} /></div><span className="mini-label">ONE PLACE</span><h3>Your daily milk records</h3><p>Customers · Entries · Bills · Payments</p><div className="new-way-status"><Check size={15} /> Clearer, connected records</div></div>
            </div>
          </div>
        </section>

        <section className="section how-section" id="how">
          <div className="container">
            <SectionIntro label="How it works" title="Four everyday steps." text="A simple flow from the first customer to the month-end balance." />
            <Reveal className="steps-grid">{steps.map(({ icon: Icon, number, title, text }, i) => <article className="step-card" key={number}><div className="step-top"><span className="step-icon"><Icon size={21} /></span><span className="step-number">{number}</span></div><h3>{title}</h3><p>{text}</p>{i < steps.length - 1 && <span className="step-connector" aria-hidden="true" />}</article>)}</Reveal>
          </div>
        </section>

        <section className="section features-section" id="features">
          <div className="container">
            <SectionIntro label="Made for milk delivery" title="The details that make up your day." text="A look at the work Milk Management is being designed to support. Items marked “Coming soon” are not yet available." />
            <Reveal className="features-grid">{FEATURES.map(({ icon: Icon, title, text, status }) => <article className="feature-card" key={title}><span className="feature-icon"><Icon size={20} /></span><div><h3>{title}{status === "coming-soon" && <span className="coming-badge">Coming soon</span>}</h3><p>{text}</p></div></article>)}</Reveal>
          </div>
        </section>

        <section className="section showcase-section">
          <div className="container showcase-container">
            <div className="showcase-copy"><SectionIntro label="A familiar flow" title="See how the numbers stay connected." text="Illustrative screens show how daily entries, bills, payments, and balances can fit together." /><div className="showcase-example"><span className="example-dot" />Example figures only—not live app data.</div><Link className="text-link" href="/download">Explore the app <ArrowRight size={17} /></Link></div>
            <ShowcaseTabs />
          </div>
        </section>

        <section className="section roles-section">
          <div className="container"><SectionIntro label="A shared routine" title="Useful for everyone on the route." text="A milk business is a team effort. Records should make the hand-offs easier." />
            <Reveal className="roles-grid">{roleCards.map(({ icon: Icon, title, text }) => <article className="role-card" key={title}><span className="role-icon"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></article>)}</Reveal>
          </div>
        </section>

        <section className="section transparency-section">
          <div className="container transparency-grid">
            <div><SectionIntro label="One clear reference" title="Fewer “did I get that?” moments." text="A customer view is being designed to make daily milk, bills, and payments easier to discuss together." /><ul className="check-list"><li><Check size={17} /> See daily delivery history</li><li><Check size={17} /> Review bill and payment details</li><li><Check size={17} /> Understand how a balance is calculated</li></ul><p className="availability-note">Customer-facing features are planned and may change before release.</p></div>
            <div className="customer-card"><div className="customer-card-head"><span className="customer-avatar blue">A</span><span><b>Amit Patel</b><small>Customer view · Example</small></span><span className="customer-menu">···</span></div><div className="customer-month">JANUARY SUMMARY</div><div className="customer-stat"><span>Milk delivered</span><b>31 L <small>example</small></b></div><div className="customer-stat"><span>Total bill</span><b>₹1,850</b></div><div className="customer-stat"><span>Paid</span><b className="paid-value">− ₹1,500</b></div><div className="customer-balance"><span>Balance remaining</span><b>₹350</b></div><div className="customer-foot"><ShieldCheck size={15} /> Example figures for illustration</div></div>
          </div>
        </section>

        <section className="section trust-section">
          <div className="container trust-layout"><div><SectionIntro label="Built around trust" title="Records you can feel good about." text="Your business depends on people trusting the details. The product is being built with that responsibility in mind." /></div><div className="trust-points"><article><span><ShieldCheck size={19} /></span><div><h3>Private business records</h3><p>Each business’s customer and delivery details should stay private to that business.</p></div></article><article><span><Wallet size={19} /></span><div><h3>Payment history matters</h3><p>Payment history should remain visible—not quietly disappear when records change.</p></div></article><article><span><Bell size={19} /></span><div><h3>Corrections should be clear</h3><p>When a mistake needs fixing, the change should be understandable and accountable.</p></div></article><p className="availability-note">The app is not released yet. These are product principles, not a claim that the service is currently available.</p></div></div>
        </section>

        <section className="download-section" id="download">
          <div className="container download-section-inner"><div><span className="eyebrow eyebrow-light"><PackageCheck size={15} /> ANDROID APP</span><h2>{appAvailable ? "Ready when you are." : "Be first to hear when it’s ready."}</h2><p>{appAvailable ? "Get the app and keep your milk business close at hand." : "The Android app is still being prepared. Leave your details and we’ll share an update when early access is available."}</p></div><DownloadActions /><span className="download-spark">✳</span></div>
        </section>

        <section className="section blog-preview-section">
          <div className="container"><div className="blog-preview-heading"><SectionIntro label="From the blog" title="Small ideas for smoother mornings." text="Practical notes for organizing the work behind every delivery." /><Link className="text-link blog-all-link" href="/blog">All articles <ArrowRight size={17} /></Link></div>
            <div className="post-grid">{posts.map((post, i) => <article className={`post-card post-card-${i}`} key={post.slug}><div className="post-illustration"><BookOpen size={25} /><span>{String(i + 1).padStart(2, "0")}</span></div><div className="post-card-body"><div className="post-meta"><time dateTime={post.date}>{formatBlogDate(post.date)}</time><span>{post.readingTime} min read</span></div><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.excerpt}</p><Link href={`/blog/${post.slug}`} className="text-link">Read article <ArrowRight size={15} /></Link></div></article>)}</div>
          </div>
        </section>

        <section className="section faq-section" id="faq"><div className="container faq-layout"><div><SectionIntro label="Good to know" title="A few common questions." text="The app is still in preparation, so we’ll be clear about what is and isn’t decided." /><Link className="text-link" href="/download">More about the app <ArrowRight size={16} /></Link></div><FaqList items={faqItems} /></div></section>

        <section className="section contact-section" id="contact"><div className="container contact-grid"><div><SectionIntro label="Early access" title="Tell us about your milk route." text="Share a little about your business. We’ll use it to understand what local distributors need most." /><div className="contact-note"><CirclePause size={18} /><span>No spam. Your details are used only to respond to your request.</span></div><WhatsAppContact /></div><EarlyAccessForm /></div></section>
      </main>
    </>
  );
}
