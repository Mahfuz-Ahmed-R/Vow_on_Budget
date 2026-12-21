export const SITE_CONFIG = {
  "brand": "Vow on Budget",
  "slugName": "vow-on-budget",
  "tagline": "Realistic wedding budget breakdowns, planning checklists, and affordable DIY decor guides.",
  "heroTitle": "Vow on Budget: Real Numbers, Calm Planning",
  "heroSubtitle": "Itemized modelled wedding budgets, 12-month checklists, and affordable decor ideas.",
  "niche": "Budget Wedding Planning",
  "pinterest": "@vowonbudget",
  "postRoute": "blog",
  "privacyRoute": "privacy-policy",
  "extraLegal": "disclaimer",
  "aboutSummary": "Vow on Budget creates transparent, itemized wedding budget examples and practical planning checklists.",
  "honestyNote": "All wedding budgets are modelled planning examples, not real weddings. Prices vary significantly by city and season.",
  "categories": [
    {
      "name": "Budget Wedding Ideas",
      "slug": "budget-wedding-ideas"
    },
    {
      "name": "Affordable Wedding Decor",
      "slug": "affordable-wedding-decor"
    },
    {
      "name": "DIY Wedding Details",
      "slug": "diy-wedding-details"
    },
    {
      "name": "Wedding Planning Checklist",
      "slug": "wedding-planning-checklist"
    },
    {
      "name": "Wedding Theme Ideas on a Budget",
      "slug": "wedding-theme-ideas-on-a-budget"
    }
  ]
} as const;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://vow-on-budget.vercel.app').replace(/\/+$/, '');
