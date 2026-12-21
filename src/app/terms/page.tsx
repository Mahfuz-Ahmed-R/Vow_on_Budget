import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Terms of Use — ${SITE_CONFIG.brand}`,
  description: `Terms of use for ${SITE_CONFIG.brand}.`,
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <div className="article-wrap">
      <h1>Terms of Use</h1>
      <p className="standfirst">Last updated: 2026-12-21</p>
      <p>By accessing {SITE_CONFIG.brand}, you agree to use our guides, checklists, and templates for personal, non-commercial informational purposes.</p>
      <h2>Informational Purpose</h2>
      <p>All content is provided for general educational and planning purposes only. It is not professional financial, medical, legal, or dietary advice.</p>
      <h2>Intellectual Property</h2>
      <p>Original articles, layouts, and printable templates on this site belong to {SITE_CONFIG.brand}. You are welcome to print or download templates for personal use.</p>
    </div>
  );
}
