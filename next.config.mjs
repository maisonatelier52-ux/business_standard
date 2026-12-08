import { readFileSync } from "node:fs";
import { categoryUrlSlug } from "./lib/categories.js";
import { CATEGORY_MOVES, HELD_ARTICLES } from "./lib/taxonomy.mjs";

// Former sections (Politics, U.S., World) were merged into Economy & Public
// Policy, and Investigations became Public Records & Accountability. Every
// moved article keeps a permanent redirect from each URL it previously had.
// Articles held for editorial rework (lib/taxonomy.mjs) get no redirect and
// return 404 rather than redirecting to an unrelated page.
const articles = JSON.parse(readFileSync(new URL("./public/data/articles.json", import.meta.url), "utf8"));
const legacySlug = { politics: "politics", "u.s": "us", world: "world", investigation: "investigation" };

const redirectsBySource = new Map();
function addRedirect(source, destination) {
  if (source !== destination && !redirectsBySource.has(source)) {
    redirectsBySource.set(source, { source, destination, permanent: true });
  }
}

for (const [originalCategory, items] of Object.entries(articles)) {
  for (const article of items) {
    if (HELD_ARTICLES[article.slug] || article.isPublished === false || article.isPublished === "false") continue;
    const finalCategory = CATEGORY_MOVES[article.slug] || originalCategory;
    const destination = `/${categoryUrlSlug(finalCategory)}/${article.slug}`;
    // URL under the category the article sits in inside articles.json.
    addRedirect(`/${originalCategory}/${article.slug}`, destination);
    // URL under the section the article used to belong to before the 2026 merge.
    if (article.legacyCategory) addRedirect(`/${legacySlug[article.legacyCategory]}/${article.slug}`, destination);
    // The old /investigation/... URL for anything now in Public Records & Accountability.
    if (finalCategory === "investigation") addRedirect(`/investigation/${article.slug}`, destination);
  }
}

const nextConfig = {
  images: { unoptimized: false },
  async redirects() {
    return [
      { source: "/business/canadian-boycott-of-u-s-goods-pressures-familiar-brands", destination: "/business/canadian-boycott-us-goods-pressures-familiar-brands", permanent: true },
      { source: "/politics", destination: "/economy", permanent: true },
      { source: "/us", destination: "/economy", permanent: true },
      { source: "/world", destination: "/economy", permanent: true },
      { source: "/investigation", destination: "/public-records-accountability", permanent: true },
      ...redirectsBySource.values(),
    ];
  },
};
export default nextConfig;
