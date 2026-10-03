import Link from "@/components/static-link";
import { ArrowLeft, Milk } from "lucide-react";

export default function NotFound() {
  return <main className="inner-page not-found-page"><div className="not-found-card"><span className="not-found-icon"><Milk size={28} /></span><span className="eyebrow">PAGE NOT FOUND</span><h1>Looks like this page took a different route.</h1><p>The link may be old, or the page may have moved. Let’s get you back to the right place.</p><Link className="button button-primary" href="/"><ArrowLeft size={16} /> Back to home</Link></div></main>;
}
