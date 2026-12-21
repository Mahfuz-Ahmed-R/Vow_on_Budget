"use client";
import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

interface TocItem {
  id: string;
  text: string;
}

export function ReadingTools({
  slug,
  title,
  jumpHref = "#article-body",
  jumpLabel = "Jump to Guide ↓",
}: {
  slug: string;
  title: string;
  jumpHref?: string;
  jumpLabel?: string;
}) {
  const [progress, setProgress] = useState(0);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [saved, setSaved] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [toast, setToast] = useState("");
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const storageKey = `saved_posts_${SITE_CONFIG.slugName}_v1`;

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      const list: { slug: string }[] = raw ? JSON.parse(raw) : [];
      setSaved(list.some((item) => item.slug === slug));
    } catch {
      setSaved(false);
    }
  }, [storageKey, slug]);

  useEffect(() => {
    const container = document.querySelector("article.article-wrap");
    if (!container) return;
    const headings = Array.from(container.querySelectorAll("h2"));
    const items: TocItem[] = [];
    headings.forEach((h, idx) => {
      const text = (h.textContent || "").trim();
      if (!text) return;
      if (!h.id) {
        h.id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || `sec-${idx + 1}`;
      }
      items.push({ id: h.id, text });
    });
    setToc(items);
  }, [slug]);

  useEffect(() => {
    return () => {
      if (wakeLockRef.current) wakeLockRef.current.release().catch(() => {});
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const toggleSave = () => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      const list: { slug: string; title: string; savedAt: string }[] = raw ? JSON.parse(raw) : [];
      const exists = list.some((item) => item.slug === slug);
      const next = exists
        ? list.filter((item) => item.slug !== slug)
        : [{ slug, title, savedAt: new Date().toISOString() }, ...list];
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setSaved(!exists);
      showToast(!exists ? "Saved to bookmarks ★" : "Removed from bookmarks");
    } catch {
      // ignore
    }
  };

  const toggleFocusMode = async () => {
    if (focusMode) {
      if (wakeLockRef.current) {
        await wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
      }
      setFocusMode(false);
      showToast("Screen-awake mode off");
      return;
    }
    try {
      const nav = navigator as Navigator & {
        wakeLock?: { request: (type: "screen") => Promise<{ release: () => Promise<void> }> };
      };
      if (nav.wakeLock) {
        wakeLockRef.current = await nav.wakeLock.request("screen");
      }
      setFocusMode(true);
      showToast("Screen will stay awake ☀");
    } catch {
      setFocusMode(true);
      showToast("Focus mode on");
    }
  };

  return (
    <>
      <div
        className="read-progress"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
        style={{ width: `${progress}%` }}
      />
      <div className="reading-toolbar no-print">
        <a href={jumpHref} className="btn-secondary" style={{ minHeight: "40px", padding: "8px 14px" }}>
          {jumpLabel}
        </a>
        <button type="button" className={`bookmark-btn${saved ? " saved" : ""}`} onClick={toggleSave} aria-pressed={saved}>
          {saved ? "★ Saved" : "☆ Save for later"}
        </button>
        <button type="button" className={`focus-btn${focusMode ? " cook-active" : ""}`} onClick={toggleFocusMode} aria-pressed={focusMode}>
          {focusMode ? "☀ Screen Awake: ON" : "☀ Keep Screen Awake"}
        </button>
        {toast && <span className="toast-pill" role="status">{toast}</span>}
      </div>
      {toc.length >= 2 && (
        <details className="toc-box no-print">
          <summary style={{ cursor: "pointer", fontWeight: 700 }}>In this guide ({toc.length})</summary>
          <ol style={{ margin: "8px 0 0", paddingLeft: "20px" }}>
            {toc.map((item) => (
              <li key={item.id} style={{ margin: "4px 0" }}>
                <a href={`#${item.id}`}>{item.text}</a>
              </li>
            ))}
          </ol>
        </details>
      )}
    </>
  );
}
