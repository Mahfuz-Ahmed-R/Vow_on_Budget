import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { websiteJsonLd } from "@/lib/ld";
import { SITE_CONFIG } from "@/lib/site-config";
import { CountUp, HeroSlideshow, StatText, type SlideItem } from "@/components/MotionPrimitives";

const METHOD_STEPS = [
  {
    title: "1. Lock the guest count first",
    text: "Every guest adds food, a chair, a place setting and favors. Cutting 30 guests at a modelled $56 a plate saves about $1,680 before you touch decor.",
  },
  {
    title: "2. Book venue + food before decor",
    text: "Venue and catering usually take 55–60% of a small budget. Get written quotes for those two first, then spend what is left on the pretty parts.",
  },
  {
    title: "3. Pick at most two DIY projects",
    text: "Centerpieces and signage are the sweet spot. Finish both at least one week early so the last week stays calm, not crafty.",
  },
  {
    title: "4. Keep a 5–10% contingency line",
    text: "Taxes, tips, delivery fees and last-minute rentals are real. A modelled buffer in the budget beats a surprise on the card.",
  },
];

export default function HomePage() {
  const posts = getAllPosts();
  const collage = [posts[0], posts[3], posts[10], posts[12]].filter(Boolean);
  const cover = posts.find((p) => p.slug.includes("10-000")) ?? posts[0];
  const moreGuides = posts.filter((p) => p.slug !== cover.slug).slice(0, 9);
  const tableCount = posts.filter((p) => p.table).length;
  const checklistCount = posts.filter((p) => p.checklist && p.checklist.length > 0).length;

  const stats = [
    { value: String(posts.length), label: "Budget wedding guides" },
    { value: String(SITE_CONFIG.categories.length), label: "Planning categories" },
    { value: String(tableCount), label: "Itemized budget tables" },
    { value: String(checklistCount), label: "Printable-style checklists" },
  ];

  const slides: SlideItem[] = (collage.length ? collage : posts.slice(0, 4)).map((post) => ({
    src: post.image,
    alt: post.imageAlt,
    caption: `${post.title} · ${post.readTime}`,
    href: `/${SITE_CONFIG.postRoute}/${post.slug}`,
  }));
  const marqueeText = posts.map((p) => p.title.toUpperCase()).join("  ·  ") + "  ·  ";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />

      <section className="hero hero-lively">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="kicker fade-up" style={{ animationDelay: "0.05s" }}>
                {SITE_CONFIG.niche} · <CountUp target={posts.length} /> guides
              </p>
              <h1 className="fade-up" style={{ animationDelay: "0.12s" }}>{SITE_CONFIG.heroTitle}</h1>
              <p className="lede hero-lede fade-up" style={{ animationDelay: "0.2s" }}>{SITE_CONFIG.heroSubtitle}</p>
              <p className="hero-note fade-up" style={{ animationDelay: "0.24s" }}>
                Every budget here is a clearly labelled modelled example with line items that add
                up — never a real wedding dressed up as one.
              </p>
              <form action={`/${SITE_CONFIG.postRoute}`} method="get" className="search-row fade-up" style={{ animationDelay: "0.3s" }} role="search">
                <input
                  type="search"
                  name="q"
                  placeholder="Search budgets, checklists, decor..."
                  aria-label="Search guides"
                />
                <button type="submit" className="btn-primary">Search</button>
              </form>
              <div className="stat-strip fade-up" style={{ animationDelay: "0.36s" }} aria-label="Site highlights">
                {stats.map((s) => (
                  <div key={s.label} className="stat-box">
                    <strong><StatText value={s.value} /></strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <HeroSlideshow slides={slides} ariaLabel="Editorial covers from our wedding guides" />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <article className="cover-feature">
            <Link href={`/${SITE_CONFIG.postRoute}/${cover.slug}`} className="cover-media">
              <Image src={cover.image} alt={cover.imageAlt} width={1400} height={900} />
              <span className="budget-badge">{cover.keyFacts[0]?.value ?? "Modelled budget"}</span>
            </Link>
            <div className="cover-body">
              <span className="card-cat">Cover Feature • {cover.category}</span>
              <h2>
                <Link href={`/${SITE_CONFIG.postRoute}/${cover.slug}`}>{cover.title}</Link>
              </h2>
              <p>{cover.excerpt}</p>
              <ul className="cover-facts">
                {cover.keyFacts.map((f) => (
                  <li key={f.label}>
                    <span>{f.label}</span>
                    <strong>{f.value}</strong>
                  </li>
                ))}
              </ul>
              <Link href={`/${SITE_CONFIG.postRoute}/${cover.slug}`} className="btn-primary">
                See the full breakdown →
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <h2>Browse by Category</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>View all {posts.length} guides →</Link>
          </div>
          <div className="grid-cats">
            {SITE_CONFIG.categories.map((cat) => {
              const inCat = posts.filter((p) => p.categorySlug === cat.slug);
              const coverPost = inCat[0];
              const slides: SlideItem[] = (collage.length ? collage : posts.slice(0, 4)).map((post) => ({
    src: post.image,
    alt: post.imageAlt,
    caption: `${post.title} · ${post.readTime}`,
    href: `/${SITE_CONFIG.postRoute}/${post.slug}`,
  }));
  const marqueeText = posts.map((p) => p.title.toUpperCase()).join("  ·  ") + "  ·  ";

  return (
                <Link key={cat.slug} href={`/category/${cat.slug}`} className="cat-tile cat-tile-img">
                  {coverPost && (
                    <Image src={coverPost.image} alt={coverPost.imageAlt} width={700} height={420} />
                  )}
                  <span className="cat-tile-body">
                    <strong>{cat.name}</strong>
                    <span>
                      {inCat.length} {inCat.length === 1 ? "guide" : "guides"} with real numbers
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>The Vow on Budget Method</h2>
          </div>
          <div className="method-grid">
            {METHOD_STEPS.map((step) => (
              <article key={step.title} className="method-card">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <h2>More Guides With Real Numbers</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>See full archive →</Link>
          </div>
          <div className="grid-3">
            {moreGuides.map((post) => (
              <article key={post.slug} className="card">
                <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`} className="card-media">
                  <Image src={post.image} alt={post.imageAlt} width={1200} height={800} />
                  {post.keyFacts[0] && <span className="budget-badge">{post.keyFacts[0].value}</span>}
                </Link>
                <div className="card-body">
                  <span className="card-cat">{post.category}</span>
                  <h3>
                    <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <div className="card-meta">{post.readTime} • Modelled example</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="pinterest-cta">
            <div>
              <h2>Save these ideas on Pinterest</h2>
              <p>
                Follow <strong>{SITE_CONFIG.pinterest}</strong> for budget breakdowns, checklists
                and decor ideas you can actually afford — every Pin links to the full guide.
              </p>
            </div>
            <a
              href="https://www.pinterest.com/vowonbudget/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Follow {SITE_CONFIG.pinterest} →
            </a>
          </div>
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
