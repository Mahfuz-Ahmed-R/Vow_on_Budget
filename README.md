# Vow on Budget

Realistic wedding budget breakdowns, planning checklists, and affordable DIY decor guides.

- **Pinterest Account:** @vowonbudget
- **Stack:** Next.js 15 (App Router), TypeScript, Vercel Web Analytics

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:
- `NEXT_PUBLIC_SITE_URL`: Live canonical URL (e.g. `https://vow-on-budget.vercel.app`)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Google Analytics 4 Measurement ID (`G-...`)
- `NEXT_PUBLIC_PINTEREST_CLAIM`: Pinterest `p:domain_verify` content string
- `NEXT_PUBLIC_GSC_VERIFICATION`: Google Search Console verification meta content
- `NEXT_PUBLIC_BING_VERIFICATION`: Bing Webmaster Tools verification meta content

## How to Add a New Post

1. Add a new hero image in `public/images/<slug>.webp` (1200x800 WebP recommended).
2. Add a new entry to `src/data/posts.json` with a unique permanent `slug`, `title`, `category`, `categorySlug`, `excerpt`, `intro`, `sections`, `checklist` / `recipe` / `table` / `calculatorType`, and `faqs`.
3. `sitemap.xml` and `feed.xml` update automatically on build.

## Deploy on Vercel

1. Import this repo in Vercel with **Framework Preset: Next.js**.
2. Add the environment variables above.
3. Deploy and verify `/sitemap.xml`, `/robots.txt`, `/ads.txt`, and `/llms.txt`.
