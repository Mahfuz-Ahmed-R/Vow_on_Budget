"use client";
import { useEffect, useState } from "react";

interface Props {
  storageKey: string;
  title?: string;
  items: string[];
}

export function InteractiveChecklist({ storageKey, title = "Interactive Checklist", items }: Props) {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`chk_${storageKey}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === items.length) {
          setChecked(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, [storageKey, items.length]);

  const toggle = (idx: number) => {
    const next = checked.map((v, i) => (i === idx ? !v : v));
    setChecked(next);
    try {
      localStorage.setItem(`chk_${storageKey}`, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const reset = () => {
    const next = items.map(() => false);
    setChecked(next);
    try {
      localStorage.removeItem(`chk_${storageKey}`);
    } catch {
      // ignore
    }
  };

  const doneCount = checked.filter(Boolean).length;

  return (
    <section className="tool-box" aria-label={title}>
      <div className="tool-head">
        <div>
          <h2>{title}</h2>
          <p style={{ margin: "4px 0 0", fontSize: "0.88rem", color: "var(--muted)" }}>
            {doneCount} of {items.length} completed
          </p>
        </div>
        <div className="no-print" style={{ display: "flex", gap: "8px" }}>
          <button type="button" className="btn-secondary" onClick={() => window.print()}>
            Print Checklist
          </button>
          <button type="button" className="btn-secondary" onClick={reset}>
            Reset
          </button>
        </div>
      </div>
      <div>
        {items.map((item, idx) => (
          <label key={idx} className={`check-item ${checked[idx] ? "done" : ""}`}>
            <input
              type="checkbox"
              checked={checked[idx] || false}
              onChange={() => toggle(idx)}
            />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
