"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

export interface SocialShareProps {
  url?: string;
  title?: string;
  imageUrl?: string;
  description?: string;
  label?: string;
  compact?: boolean;
}

export function SocialShare({
  url,
  title,
  imageUrl,
  description,
  label = "Share with friends",
  compact = false,
}: SocialShareProps) {
  const [resolvedUrl, setResolvedUrl] = useState(url || "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (url) {
      setResolvedUrl(url);
    } else if (typeof window !== "undefined") {
      setResolvedUrl(window.location.href);
    }
  }, [url]);

  const resolvedTitle = title || SITE_CONFIG.brand;
  const resolvedDesc = description || SITE_CONFIG.tagline;
  const shareText = resolvedDesc ? `${resolvedTitle} — ${resolvedDesc}` : resolvedTitle;
  const encodedUrl = encodeURIComponent(resolvedUrl);
  const encodedTitle = encodeURIComponent(resolvedTitle);
  const encodedText = encodeURIComponent(shareText);

  async function handleNativeShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: resolvedTitle,
          text: resolvedDesc || resolvedTitle,
          url: resolvedUrl,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(resolvedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  }

  const pinHref = imageUrl
    ? `https://www.pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodeURIComponent(imageUrl)}&description=${encodedTitle}`
    : `https://www.pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`;

  const channels = [
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${resolvedUrl}`)}`,
      className: "ss-wa",
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.93 9.93 0 0 0-8.46 15.16L2 22l4.98-1.52A9.95 9.95 0 1 0 12.04 2Zm5.8 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.32-1.65-.62-2.9-1.26-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.08.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.6.17.29.77 1.27 1.66 2.06 1.14 1.02 2.1 1.34 2.4 1.48.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.15.48.22.55.34.08.12.08.7-.16 1.38Z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      className: "ss-fb",
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.49-1.46H16.7V4.96c-.3-.04-1.33-.13-2.53-.13-2.5 0-4.22 1.53-4.22 4.34V11H7.2v3h2.75v8h3.55Z" />
        </svg>
      ),
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
      className: "ss-x",
      icon: (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
        </svg>
      ),
    },
    {
      name: "Telegram",
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      className: "ss-tg",
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M21.94 4.66a1.1 1.1 0 0 0-1.16-.18L3.1 11.46a1.05 1.05 0 0 0 .06 1.98l4.46 1.4 1.72 5.38c.13.41.63.54.93.24l2.48-2.42 4.67 3.44c.42.31 1.02.09 1.14-.42l3.6-15.27a1.1 1.1 0 0 0-.22-1.13ZM9.4 14.37l8.53-5.34-6.75 6.45-.33 2.98-1.45-4.09Z" />
        </svg>
      ),
    },
    {
      name: "Email",
      href: `mailto:?subject=${encodedTitle}&body=${encodeURIComponent(`${shareText}\n\n${resolvedUrl}`)}`,
      className: "ss-mail",
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      ),
    },
  ];

  return (
    <div className={`social-share no-print${compact ? " social-share--compact" : ""}`} aria-label={label}>
      <span className="ss-label">{label}:</span>
      <div className="ss-list">
        {!compact && (
          <>
            <a
              href={pinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ss-btn ss-pin"
              aria-label="Save to Pinterest"
              title="Save to Pinterest"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.64 19.31c-.05-.8-.1-2.03.02-2.9.11-.78.7-4.96.7-4.96s-.18-.36-.18-.9c0-.84.49-1.47 1.1-1.47.52 0 .77.39.77.85 0 .52-.33 1.3-.5 2.02-.14.6.3 1.1.9 1.1 1.08 0 1.9-1.14 1.9-2.78 0-1.45-1.04-2.47-2.53-2.47-1.72 0-2.73 1.29-2.73 2.63 0 .52.2 1.08.45 1.38.05.06.06.11.04.17l-.17.68c-.03.11-.09.14-.21.08-.77-.36-1.25-1.48-1.25-2.38 0-1.94 1.41-3.72 4.06-3.72 2.13 0 3.79 1.52 3.79 3.55 0 2.12-1.34 3.82-3.2 3.82-.62 0-1.21-.32-1.41-.7l-.38 1.46c-.14.54-.52 1.21-.77 1.62A10 10 0 1 0 12 2Z" />
              </svg>
              <span>Save</span>
            </a>
            <button
              type="button"
              className="ss-btn"
              onClick={() => window.print()}
              aria-label="Print guide"
              title="Print guide"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              <span>Print</span>
            </button>
          </>
        )}
        <button
          type="button"
          className="ss-btn ss-native"
          onClick={handleNativeShare}
          aria-label="Share or copy link"
          title="Share or copy link"
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
          </svg>
          {!compact && <span>{copied ? "Copied!" : "Share"}</span>}
        </button>
        {channels.map((ch) => (
          <a
            key={ch.name}
            className={`ss-btn ${ch.className}`}
            href={ch.href}
            target={ch.name === "Email" ? undefined : "_blank"}
            rel={ch.name === "Email" ? undefined : "noopener noreferrer"}
            aria-label={`Share on ${ch.name}`}
            title={`Share on ${ch.name}`}
          >
            {ch.icon}
            {!compact && <span className="ss-name">{ch.name}</span>}
          </a>
        ))}
      </div>
    </div>
  );
}

export default SocialShare;

