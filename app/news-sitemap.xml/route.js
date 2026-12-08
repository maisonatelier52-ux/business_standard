import { articles } from "@/data/news";
import { categoryUrlSlug } from "@/lib/categories";
import { siteConfig } from "@/lib/site";

// Google News sitemap: only articles published within the last two days.
// Rendered per request so the two-day window always moves with the clock.
export const dynamic = "force-dynamic";

const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;
const escapeXml = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export function GET() {
  const cutoff = Date.now() - TWO_DAYS_MS;
  const recent = articles.filter((article) => article.indexable && Date.parse(article.publishedAt) >= cutoff);
  const entries = recent
    .map(
      (article) => `  <url>
    <loc>${escapeXml(`${siteConfig.url}/${categoryUrlSlug(article.category)}/${article.slug}`)}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(siteConfig.name)}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${new Date(article.publishedAt).toISOString()}</news:publication_date>
      <news:title>${escapeXml(article.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${entries}
</urlset>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}
