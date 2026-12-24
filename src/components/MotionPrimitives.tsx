"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface CountUpProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export function CountUp({
  target,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1400,
}: CountUpProps) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }

    let raf = 0;
    const runAnimation = () => {
      if (started.current) return;
      started.current = true;
      const start = performance.now();
      function tick(now: number) {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setVal(target * eased);
        if (t < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setVal(target);
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      runAnimation();
      return () => cancelAnimationFrame(raf);
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnimation();
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);

    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  const formatted =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-US");

  return (
    <span ref={ref} className="countup">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export interface SlideItem {
  src: string;
  alt: string;
  caption: string;
  href?: string;
}

export function HeroSlideshow({
  slides,
  ariaLabel = "Featured highlights",
}: {
  slides: SlideItem[];
  ariaLabel?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(id);
  }, [slides.length]);

  const active = slides[index] || slides[0];
  if (!active) return null;

  return (
    <figure className="hero-photo">
      <div className="hero-frame">
        {slides.map((s, i) => (
          <div
            key={`${s.src}-${i}`}
            className={`slide-layer ${i === index ? "is-active" : ""}`}
            aria-hidden={i !== index}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(max-width: 820px) 100vw, 560px"
            />
          </div>
        ))}
      </div>
      <figcaption className="hero-caption">
        <span>
          COVER {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
        {active.href ? (
          <Link href={active.href}>{active.caption} →</Link>
        ) : (
          <span>{active.caption}</span>
        )}
      </figcaption>
      {slides.length > 1 && (
        <div className="slide-dots" role="tablist" aria-label={ariaLabel}>
          {slides.map((s, i) => (
            <button
              key={s.caption + i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show slide ${i + 1}: ${s.caption}`}
              className={`slide-dot ${i === index ? "is-active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </figure>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function StatText({ value }: { value: string }) {
  const match = value.trim().match(/^(\d+)$/);
  if (match) {
    return <CountUp target={parseInt(match[1], 10)} />;
  }
  return <>{value}</>;
}
