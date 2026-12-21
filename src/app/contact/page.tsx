import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Contact — ${SITE_CONFIG.brand}`,
  description: `Get in touch with the ${SITE_CONFIG.brand} editorial team.`,
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <div className="article-wrap">
      <h1>Contact {SITE_CONFIG.brand}</h1>
      <p className="standfirst">
        Questions, corrections, or feedback on a guide? Send us a note below.
      </p>
      <ContactForm />
    </div>
  );
}
