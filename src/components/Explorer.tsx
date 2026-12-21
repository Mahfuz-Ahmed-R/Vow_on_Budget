"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Post } from "@/lib/posts";
import { SITE_CONFIG } from "@/lib/site-config";

export function Explorer({ posts, initialQuery = "" }: { posts: Post[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCat, setSelectedCat] = useState("all");
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [onlySaved, setOnlySaved] = useState(false);

  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const qParam = sp.get("q");
      if (qParam) setQuery(qParam);
      const raw = window.localStorage.getItem(`saved_posts_${SITE_CONFIG.slugName}_v1`);
      const list: { slug: string }[] = raw ? JSON.parse(raw) : [];
      setSavedSlugs(list.map((i) => i.slug));
    } catch {
      setSavedSlugs([]);
    }
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesSaved = !onlySaved || savedSlugs.includes(p.slug);
      const matchesCat = selectedCat === "all" || p.categorySlug === selectedCat;
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesSaved && matchesCat && matchesQ;
    });
  }, [posts, query, selectedCat, onlySaved, savedSlugs]);

  return (
    <div>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search guides, checklists, templates..."
          aria-label="Search guides"
          style={{
            flex: "1 1 260px",
            minHeight: "44px",
            padding: "10px 14px",
            border: "1px solid var(--line)",
            borderRadius: "var(--radius)",
            background: "var(--surface)",
            color: "var(--ink)",
          }}
        />
        <select
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value)}
          aria-label="Filter by category"
          style={{
            minHeight: "44px",
            padding: "10px 14px",
            border: "1px solid var(--line)",
            borderRadius: "var(--radius)",
            background: "var(--surface)",
            color: "var(--ink)",
          }}
        >
          <option value="all">All Categories ({posts.length})</option>
          {SITE_CONFIG.categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          className={onlySaved ? "btn-primary" : "btn-secondary"}
          onClick={() => setOnlySaved((v) => !v)}
          aria-pressed={onlySaved}
        >
          ★ Saved ({savedSlugs.length})
        </button>
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>No guides matched your filter. Try clearing the search or Saved toggle.</p>
      ) : (
        <div className="grid-3">
          {filtered.map((post) => (
            <article key={post.slug} className="card">
              <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={1200}
                  height={800}
                  style={{ width: "100%", height: "200px", objectFit: "cover" }}
                />
              </Link>
              <div className="card-body">
                <span className="card-cat">{post.category}</span>
                <h3>
                  <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <div className="card-meta">{post.readTime} • {post.updatedAt}</div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
