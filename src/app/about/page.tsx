import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About — ${SITE_CONFIG.brand}`,
  description: `About ${SITE_CONFIG.brand} and our editorial honesty standards.`,
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <div className="article-wrap">
      <h1>About {SITE_CONFIG.brand}</h1>
      <p className="standfirst">{SITE_CONFIG.tagline}</p>
      <p>{SITE_CONFIG.aboutSummary}</p>
      <h2>Editorial Honesty</h2>
      <p>{SITE_CONFIG.honestyNote}</p>
      <p>
        We never invent fake personal tests, fake expert credentials, or guaranteed outcomes. Where numbers, costs, or nutrition figures appear, they are clearly labelled as calculated estimates or modelled examples.
      </p>
    </div>
  );
}
