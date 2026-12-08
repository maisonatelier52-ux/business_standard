// Prints how the editorial rules apply to every article. Run: node scripts/audit-editorial.mjs
import { articles } from "../data/news.js";
import reviewLedger from "../public/data/editorial-review.json" with { type: "json" };

const ledgerSlugs = Object.keys(reviewLedger.reviews);
const ignored = articles.filter((a) => ledgerSlugs.includes(a.slug) && !a.reviewedAt);
const rows = {
  published: articles.length,
  "in review ledger": ledgerSlugs.length,
  "ledger entry honoured (shown as checked)": articles.filter((a) => a.reviewedAt).length,
  "ledger entry ignored (template or no direct source)": ignored.length,
  "generic-template articles": articles.filter((a) => a.templated).length,
  "articles with no direct source": articles.filter((a) => a.directSourceCount === 0).length,
  "indexable (robots + sitemaps)": articles.filter((a) => a.indexable).length,
  "noindex until reviewed": articles.filter((a) => !a.indexable).length,
};
console.table(rows);
if (process.argv.includes("--list")) for (const a of ignored) console.log(`${a.category}/${a.slug}`);
