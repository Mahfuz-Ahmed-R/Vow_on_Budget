import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_CONFIG.brand}`,
  description: `Privacy policy for ${SITE_CONFIG.brand}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
};

export default function PrivacyPage() {
  return (
    <div className="article-wrap">
      <h1>Privacy Policy</h1>
      <p className="standfirst">Last updated: 2026-12-21</p>
      <p>{SITE_CONFIG.brand} respects your privacy. This policy explains what limited data may be collected when you browse this website.</p>
      <h2>Analytics</h2>
      <p>We may use privacy-friendly Vercel Web Analytics and Google Analytics 4 (when configured) to understand which guides are helpful and improve site speed. Interactive checklists store your checkmarks locally in your own browser via localStorage.</p>
      <h2>Cookies & Advertising</h2>
      <p>If advertising partners (such as Google AdSense) are enabled on a custom domain in the future, those partners may use cookies to serve relevant ads in accordance with applicable privacy laws. You can manage cookie preferences in your browser settings.</p>
      <h2>Contact</h2>
      <p>If you have questions about this policy, please reach out through our Contact page.</p>
    </div>
  );
}
