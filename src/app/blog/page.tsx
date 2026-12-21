import type { Metadata } from "next";
import { Explorer } from "@/components/Explorer";
import { getAllPosts } from "@/lib/posts";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `All Guides — ${SITE_CONFIG.brand}`,
  description: `Browse every guide, checklist, and template on ${SITE_CONFIG.brand}.`,
  alternates: { canonical: `${SITE_URL}/${SITE_CONFIG.postRoute}` },
};

export default function PostsIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="wrap section">
      <h1>All {SITE_CONFIG.brand} Guides</h1>
      <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
        Filter by category or search by topic. Every guide includes complete steps, numbers, or printable templates on the page.
      </p>
      <Explorer posts={posts} />
    </div>
  );
}
