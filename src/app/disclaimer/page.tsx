import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Disclaimer — ${SITE_CONFIG.brand}`,
  description: `Content and estimate disclaimer for ${SITE_CONFIG.brand}.`,
  alternates: { canonical: `${SITE_URL}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <div className="article-wrap">
      <h1>Disclaimer</h1>
      <p className="standfirst">{SITE_CONFIG.honestyNote}</p>
      <p>All budgets, nutrition figures, timelines, and planting calendars on {SITE_CONFIG.brand} are general informational examples and estimates. Always verify local prices, food allergies, and regional conditions before acting.</p>
    </div>
  );
}
