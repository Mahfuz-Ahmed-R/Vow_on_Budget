import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostsByCategorySlug } from "@/lib/posts";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SITE_CONFIG.categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = SITE_CONFIG.categories.find((c) => c.slug === slug);
  if (!cat) return { title: `Category Not Found — ${SITE_CONFIG.brand}` };
  return {
    title: `${cat.name} — ${SITE_CONFIG.brand}`,
    description: `All ${cat.name} guides, checklists, and templates from ${SITE_CONFIG.brand}.`,
    alternates: { canonical: `${SITE_URL}/category/${cat.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = SITE_CONFIG.categories.find((c) => c.slug === slug);
  if (!cat) notFound();

  const posts = getPostsByCategorySlug(slug);

  return (
    <div className="wrap section">
      <p className="kicker">Category</p>
      <h1>{cat.name}</h1>
      <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
        {posts.length} guides in this collection.
      </p>
      <div className="grid-3">
        {posts.map((post) => (
          <article key={post.slug} className="card">
            <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>
              <Image
                src={post.image}
                alt={post.imageAlt}
                width={1200}
                height={800}
                style={{ width: "100%", height: "190px", objectFit: "cover" }}
              />
            </Link>
            <div className="card-body">
              <span className="card-cat">{post.category}</span>
              <h3>
                <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>{post.title}</Link>
              </h3>
              <p>{post.excerpt}</p>
              <div className="card-meta">{post.readTime}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
