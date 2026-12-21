import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function AuthorBox() {
  const initials = SITE_CONFIG.brand
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <aside className="author-box" aria-label="About the editorial team">
      <div className="author-avatar" aria-hidden="true">{initials}</div>
      <div className="author-info">
        <strong>{SITE_CONFIG.brand} Editorial Team</strong>
        <p>{SITE_CONFIG.aboutSummary}</p>
        <div className="author-links">
          <Link href="/about">About & Standards</Link>
          <span aria-hidden="true">·</span>
          <Link href="/contact">Send Feedback</Link>
        </div>
      </div>
    </aside>
  );
}
