import { Post } from "@/lib/posts";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.brand,
    url: SITE_URL,
    description: SITE_CONFIG.tagline,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/${SITE_CONFIG.postRoute}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brand,
      url: SITE_URL,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleJsonLd(post: Post) {
  const url = `${SITE_URL}/${SITE_CONFIG.postRoute}/${post.slug}`;
  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.metaDescription,
      image: [`${SITE_URL}${post.image}`],
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      mainEntityOfPage: url,
      author: {
        "@type": "Organization",
        name: `${SITE_CONFIG.brand} Editorial Team`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.brand,
        url: SITE_URL,
      },
    },
  ];

  if (post.recipe) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Recipe",
      name: post.title,
      description: post.metaDescription,
      image: [`${SITE_URL}${post.image}`],
      author: { "@type": "Organization", name: `${SITE_CONFIG.brand} Editorial Team` },
      recipeCategory: post.category,
      recipeYield: `${post.recipe.servings} servings`,
      recipeIngredient: post.recipe.ingredients.map(
        (ing) => `${ing.amount ?? ""} ${ing.unit} ${ing.item}`.trim()
      ),
      recipeInstructions: post.recipe.steps.map((step, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        text: step,
      })),
    });
  } else if (post.checklist && post.checklist.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: post.title,
      description: post.metaDescription,
      step: post.checklist.map((item, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        text: item,
      })),
    });
  }

  if (post.faqs && post.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    });
  }

  return schemas;
}
