"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const initials = SITE_CONFIG.brand
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const navItems = [
    { href: "/", label: "Home" },
    { href: `/${SITE_CONFIG.postRoute}`, label: "All Guides" },
    { href: "/categories", label: "Categories" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="site-header">
      <div className="wrap">
        <div className="header-bar">
          <Link href="/" className="brand-link" onClick={() => setOpen(false)}>
            <span className="brand-mark" aria-hidden="true">{initials}</span>
            <span>
              <span className="brand-name">{SITE_CONFIG.brand}</span>
              <span className="brand-sub">{SITE_CONFIG.niche}</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  pathname === item.href ||
                  (item.href === "/categories" && pathname.startsWith("/category/"))
                    ? "page"
                    : undefined
                }
              >
                {item.label}
              </Link>
            ))}
            <ThemeToggle />
          </nav>

          <div style={{ display: "flex", gap: "8px", alignItems: "center" }} className="menu-controls">
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        <nav className={`nav-mobile ${open ? "open" : ""}`} aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
