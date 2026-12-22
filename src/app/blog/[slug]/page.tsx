import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorBox } from "@/components/AuthorBox";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InteractiveCalculator } from "@/components/InteractiveCalculator";
import { InteractiveChecklist } from "@/components/InteractiveChecklist";
import { PrintableTemplate } from "@/components/PrintableTemplate";
import { ReadingTools } from "@/components/ReadingTools";
import { RecipeCard } from "@/components/RecipeCard";
import { SocialShare } from "@/components/SocialShare";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/ld";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: `Not Found — ${SITE_CONFIG.brand}` };

  const url = `${SITE_URL}/${SITE_CONFIG.postRoute}/${post.slug}`;
  return {
    title: `${post.title} | ${SITE_CONFIG.brand}`,
    description: post.metaDescription,
    keywords: [post.category, SITE_CONFIG.brand, ...post.title.split(" ").filter((w) => w.length > 3).slice(0, 6)],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      url,
      siteName: SITE_CONFIG.brand,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      section: post.category,
      authors: [`${SITE_CONFIG.brand} Editorial Team`],
      images: [{ url: `${SITE_URL}${post.image}`, width: 1200, height: 800, alt: post.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
      images: [`${SITE_URL}${post.image}`],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 4);
  const fullUrl = `${SITE_URL}/${SITE_CONFIG.postRoute}/${post.slug}`;
  const fullImg = `${SITE_URL}${post.image}`;
  const ld = [
    ...articleJsonLd(post),
    breadcrumbJsonLd([
      { name: "Home", url: SITE_URL },
      { name: post.category, url: `${SITE_URL}/category/${post.categorySlug}` },
      { name: post.title, url: fullUrl },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <article className="article-wrap">
        <Breadcrumbs category={post.category} categorySlug={post.categorySlug} title={post.title} />

        <h1>{post.title}</h1>
        <p className="standfirst">{post.intro}</p>

        <div className="meta-row">
          <span>By {SITE_CONFIG.brand} Editorial Team</span>
          <span>Published: {post.publishedAt}</span>
          <span>Updated: {post.updatedAt}</span>
          <span>{post.readTime}</span>
        </div>

        <figure className="article-hero">
          <Image src={post.image} alt={post.imageAlt} width={1400} height={900} priority />
          <figcaption>
            Editorial cover illustration for this guide — not a photograph of a real wedding.
          </figcaption>
        </figure>

        <div className="honesty-banner">
          <strong>Editorial Note:</strong> {post.honestyLabel}
        </div>

        {post.keyFacts.length > 0 && (
          <div className="facts-grid facts-prominent" aria-label="Key facts">
            {post.keyFacts.map((f, i) => (
              <div key={i} className="fact-box">
                <span>{f.label}</span>
                <strong>{f.value}</strong>
              </div>
            ))}
          </div>
        )}

        <SocialShare url={fullUrl} title={post.title} imageUrl={fullImg} />

        <ReadingTools
          slug={post.slug}
          title={post.title}
          jumpHref={post.recipe ? "#recipe-card" : "#article-body"}
          jumpLabel={post.recipe ? "Jump to Recipe ↓" : "Jump to Guide ↓"}
        />

        <div id="article-body">
        {post.recipe && <RecipeCard title={post.title} recipe={post.recipe} />}

        {post.calculatorType && <InteractiveCalculator type={post.calculatorType} />}

        {post.checklist && post.checklist.length > 0 && (
          <InteractiveChecklist storageKey={post.slug} title="Action Checklist" items={post.checklist} />
        )}

        {post.printableRows && post.printableRows.length > 0 && (
          <PrintableTemplate
            title={post.printableTitle || "Printable Template"}
            rows={post.printableRows}
            filename={post.slug}
          />
        )}

        {post.table && (
          <section className="tool-box" aria-label={post.table.caption}>
            <h2>{post.table.caption}</h2>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    {post.table.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {post.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {post.table.footnote && (
              <p style={{ fontSize: "0.84rem", color: "var(--muted)", marginBottom: 0 }}>
                {post.table.footnote}
              </p>
            )}
          </section>
        )}

        {post.sections.length > 2 && (
          <nav className="toc-box" aria-label="In this guide">
            <strong>In This Guide</strong>
            <ul>
              {post.sections.map((sec, idx) => (
                <li key={idx}>
                  <a href={`#sec-${idx}`}>{sec.heading}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {post.sections.map((sec, idx) => (
          <div key={idx}>
            <section id={`sec-${idx}`} className="article-section">
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul>
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
            {idx === 1 && (
              <figure className="image-break">
                <Image
                  src={`/images/${post.slug}-middle.webp`}
                  alt={`${post.imageAlt} — detail view`}
                  width={1200}
                  height={800}
                />
                <figcaption>
                  Detail view from this guide&apos;s editorial illustration — not a photograph of a
                  real wedding.
                </figcaption>
              </figure>
            )}
            {idx === post.sections.length - 1 && (
              <figure className="image-break">
                <Image
                  src={`/images/${post.slug}-end.webp`}
                  alt={`${post.title} — editorial collage with related ${post.category} ideas`}
                  width={1200}
                  height={800}
                />
                <figcaption>
                  Editorial collage from this guide and related {post.category} guides — an
                  illustration, not a real wedding photo.
                </figcaption>
              </figure>
            )}
          </div>
        ))}

        {post.faqs.length > 0 && (
          <section className="tool-box" id="faq">
            <h2>Frequently Asked Questions</h2>
            {post.faqs.map((faq, idx) => (
              <div key={idx} style={{ padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
                <h3 style={{ margin: "0 0 6px", fontSize: "1.08rem" }}>{faq.q}</h3>
                <p style={{ margin: 0, color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </section>
        )}

        </div>
        <AuthorBox />

        <section className="section" style={{ paddingBottom: 0 }}>
          <h2>Related Guides</h2>
          <div className="grid-3">
            {related.slice(0, 3).map((rel) => (
              <article key={rel.slug} className="card">
                <Link href={`/${SITE_CONFIG.postRoute}/${rel.slug}`} className="card-media">
                  <Image src={rel.image} alt={rel.imageAlt} width={1200} height={800} />
                  {rel.keyFacts[0] && <span className="budget-badge">{rel.keyFacts[0].value}</span>}
                </Link>
                <div className="card-body">
                  <span className="card-cat">{rel.category}</span>
                  <h3>
                    <Link href={`/${SITE_CONFIG.postRoute}/${rel.slug}`}>{rel.title}</Link>
                  </h3>
                  <p>{rel.excerpt}</p>
                  <div className="card-meta">{rel.readTime} • Modelled example</div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
