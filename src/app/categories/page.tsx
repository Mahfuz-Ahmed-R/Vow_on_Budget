import type { Metadata } from "next";
import Link from "next/link";
import { getPostsByCategorySlug } from "@/lib/posts";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Categories — ${SITE_CONFIG.brand}`,
  description: `Browse all topic categories on ${SITE_CONFIG.brand}.`,
  alternates: { canonical: `${SITE_URL}/categories` },
};

export default function CategoriesPage() {
  return (
    <div className="wrap section">
      <p className="kicker">Directory</p>
      <h1>Browse All Categories</h1>
      <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
        Explore every collection on {SITE_CONFIG.brand}.
      </p>
      <div className="grid-cats">
        {SITE_CONFIG.categories.map((cat) => {
          const count = getPostsByCategorySlug(cat.slug).length;
          return (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className="cat-tile">
              <strong>{cat.name}</strong>
              <span>{count} {count === 1 ? "guide" : "guides"}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
