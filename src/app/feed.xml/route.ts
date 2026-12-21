import { getAllPosts } from "@/lib/posts";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const dynamic = "force-static";

export async function GET() {
  const posts = getAllPosts();
  const items = posts
    .map(
      (p) => `
    <item>
      <title><![CDATA[${p.title}]]></title>
      <link>${SITE_URL}/${SITE_CONFIG.postRoute}/${p.slug}</link>
      <guid>${SITE_URL}/${SITE_CONFIG.postRoute}/${p.slug}</guid>
      <description><![CDATA[${p.metaDescription}]]></description>
      <pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title><![CDATA[${SITE_CONFIG.brand}]]></title>
    <link>${SITE_URL}</link>
    <description><![CDATA[${SITE_CONFIG.tagline}]]></description>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
