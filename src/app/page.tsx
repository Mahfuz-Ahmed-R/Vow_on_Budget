import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { websiteJsonLd } from "@/lib/ld";
import { SITE_CONFIG } from "@/lib/site-config";

export default function HomePage() {
  const posts = getAllPosts();
  const featured = posts.slice(0, 6);
  const heroPost = posts[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />

      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="kicker">{SITE_CONFIG.niche}</p>
              <h1>{SITE_CONFIG.heroTitle}</h1>
              <p className="lede hero-lede">{SITE_CONFIG.heroSubtitle}</p>
              <form action={`/${SITE_CONFIG.postRoute}`} method="get" className="search-row">
                <input
                  type="search"
                  name="q"
                  placeholder="Search guides, checklists, templates..."
                  aria-label="Search guides"
                />
                <button type="submit" className="btn-primary">Search</button>
              </form>
            </div>

            {heroPost && (
              <div className="card">
                <Link href={`/${SITE_CONFIG.postRoute}/${heroPost.slug}`}>
                  <Image
                    src={heroPost.image}
                    alt={heroPost.imageAlt}
                    width={1200}
                    height={800}
                    priority
                    style={{ width: "100%", height: "270px", objectFit: "cover" }}
                  />
                </Link>
                <div className="card-body">
                  <span className="card-cat">Featured • {heroPost.category}</span>
                  <h3>
                    <Link href={`/${SITE_CONFIG.postRoute}/${heroPost.slug}`}>{heroPost.title}</Link>
                  </h3>
                  <p>{heroPost.excerpt}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Browse by Category</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>View all {posts.length} guides →</Link>
          </div>
          <div className="grid-cats">
            {SITE_CONFIG.categories.map((cat) => (
              <Link key={cat.slug} href={`/category/${cat.slug}`} className="cat-tile">
                <strong>{cat.name}</strong>
                <span>Explore guides & checklists</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Latest Guides</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>See full archive →</Link>
          </div>
          <div className="grid-3">
            {featured.map((post) => (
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
      </section>

      <section className="section">
        <div className="wrap">
          <div className="tool-box">
            <h2>About {SITE_CONFIG.brand}</h2>
            <p style={{ color: "var(--muted)", marginBottom: "14px" }}>{SITE_CONFIG.aboutSummary}</p>
            <Link href="/about" className="btn-secondary">Read Editorial Standards</Link>
          </div>
        </div>
      </section>
    </>
  );
}
