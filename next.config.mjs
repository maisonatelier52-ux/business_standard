import { readFileSync } from "node:fs";

// Former sections (Politics, U.S., World) were merged into Economy & Public
// Policy. Every moved article keeps a permanent redirect from its old URL.
const articles = JSON.parse(readFileSync(new URL("./public/data/articles.json", import.meta.url), "utf8"));
const legacySlug = { politics: "politics", "u.s": "us", world: "world", investigation: "investigation" };

const movedArticleRedirects = Object.values(articles)
  .flat()
  .filter((article) => article.legacyCategory)
  .map((article) => ({
    source: `/${legacySlug[article.legacyCategory]}/${article.slug}`,
    destination: `/${article.category}/${article.slug}`,
    permanent: true,
  }));

const nextConfig = {
  images: { unoptimized: false },
  async redirects() {
    return [
      { source: "/business/canadian-boycott-of-u-s-goods-pressures-familiar-brands", destination: "/business/canadian-boycott-us-goods-pressures-familiar-brands", permanent: true },
      { source: "/politics", destination: "/economy", permanent: true },
      { source: "/us", destination: "/economy", permanent: true },
      { source: "/world", destination: "/economy", permanent: true },
      ...movedArticleRedirects,
    ];
  },
};
export default nextConfig;
