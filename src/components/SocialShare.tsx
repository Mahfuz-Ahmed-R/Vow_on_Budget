"use client";
import { useState } from "react";

interface SocialShareProps {
  url: string;
  title: string;
  imageUrl: string;
}

export function SocialShare({ url, title, imageUrl }: SocialShareProps) {
  const [toast, setToast] = useState("");
  const pinUrl = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(imageUrl)}&description=${encodeURIComponent(title)}`;
  const xUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
  const mailUrl = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setToast("Link copied ✓");
      setTimeout(() => setToast(""), 2400);
    } catch {
      setToast("Copy unavailable");
      setTimeout(() => setToast(""), 2400);
    }
  };

  return (
    <div className="share-bar no-print" style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", margin: "20px 0" }}>
      <a href={pinUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
        Save to Pinterest
      </a>
      <button type="button" className="btn-secondary" onClick={() => window.print()}>
        Print Guide
      </button>
      <button type="button" className="btn-secondary" onClick={copy}>
        Copy Link
      </button>
      <a href={xUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
        Share on X
      </a>
      <a href={mailUrl} className="btn-secondary">
        Email
      </a>
      {toast && <span className="toast-pill" role="status">{toast}</span>}
    </div>
  );
}
