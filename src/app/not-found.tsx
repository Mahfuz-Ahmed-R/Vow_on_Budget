import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { SITE_CONFIG } from "@/lib/site-config";

export default function NotFound() {
  const popular = getAllPosts().slice(0, 4);

  return (
    <div className="article-wrap">
      <p className="kicker">404 — Page Not Found</p>
      <h1>We could not find that page</h1>
      <p className="standfirst">
        The link may have moved or been mistyped. Try searching or pick one of our popular guides below.
      </p>
      <div style={{ display: "flex", gap: "10px", marginBottom: "28px", flexWrap: "wrap" }}>
        <Link href="/" className="btn-primary">Back to Home</Link>
        <Link href={`/${SITE_CONFIG.postRoute}`} className="btn-secondary">Browse All Guides</Link>
      </div>
      <h2>Popular Guides</h2>
      <ul>
        {popular.map((p) => (
          <li key={p.slug} style={{ marginBottom: "8px" }}>
            <Link href={`/${SITE_CONFIG.postRoute}/${p.slug}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
