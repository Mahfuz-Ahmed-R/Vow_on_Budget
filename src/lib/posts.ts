import postsData from "@/data/posts.json";
import { SITE_CONFIG } from "@/lib/site-config";

export interface PostSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface RecipeData {
  prepTime: string;
  cookTime: string;
  totalTime: string;
  servings: number;
  estimatedCostPerServing: string;
  estimatedProteinPerServing?: string;
  estimatedFibrePerServing?: string;
  ingredients: { amount: number | null; unit: string; item: string }[];
  steps: string[];
  substitutions: string[];
  storage: string;
  estimateNote: string;
}

export interface TableData {
  caption: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Post {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  categorySlug: string;
  readTime: string;
  keyFacts: { label: string; value: string }[];
  publishedAt: string;
  updatedAt: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  intro: string;
  honestyLabel: string;
  sections: PostSection[];
  checklist?: string[];
  recipe?: RecipeData;
  table?: TableData;
  calculatorType?: string;
  printableTitle?: string;
  printableRows?: string[];
  faqs: FaqItem[];
  relatedSlugs?: string[];
}

const ALL_POSTS = postsData as Post[];

export function getAllPosts(): Post[] {
  return ALL_POSTS;
}

export function getPostBySlug(slug: string): Post | undefined {
  return ALL_POSTS.find((p) => p.slug === slug);
}

export function getPostsByCategorySlug(catSlug: string): Post[] {
  return ALL_POSTS.filter((p) => p.categorySlug === catSlug);
}

export function getRelatedPosts(post: Post, limit = 4): Post[] {
  const explicit = (post.relatedSlugs || [])
    .map((s) => ALL_POSTS.find((p) => p.slug === s))
    .filter((p): p is Post => Boolean(p && p.slug !== post.slug));
  const sameCat = ALL_POSTS.filter(
    (p) => p.slug !== post.slug && p.categorySlug === post.categorySlug && !explicit.some((e) => e.slug === p.slug)
  );
  const others = ALL_POSTS.filter(
    (p) => p.slug !== post.slug && p.categorySlug !== post.categorySlug && !explicit.some((e) => e.slug === p.slug)
  );
  return [...explicit, ...sameCat, ...others].slice(0, limit);
}

export function getPostUrl(slug: string): string {
  return `/${SITE_CONFIG.postRoute}/${slug}`;
}
