// Merges researched rewrites from content/rewrites/*.json into public/data/articles.json
// and records them in public/data/editorial-review.json as "pending-editor-review".
// A rewrite never marks an article as verified: a human editor must do that with
// scripts/mark-reviewed.mjs after checking the linked sources. Run: node scripts/apply-rewrites.mjs
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const articlesPath = path.join(root, "public/data/articles.json");
const ledgerPath = path.join(root, "public/data/editorial-review.json");
const dir = path.join(root, "content/rewrites");

const articles = JSON.parse(fs.readFileSync(articlesPath, "utf8"));
const ledger = JSON.parse(fs.readFileSync(ledgerPath, "utf8"));
const bySlug = new Map();
for (const items of Object.values(articles)) for (const a of items) bySlug.set(a.slug, a);

const FIELDS = ["excerpt", "metaDescription", "keyTakeaways", "whyItMatters", "whatToWatch", "content", "sources", "updatedAt", "readTime", "title", "metaTitle", "newsType", "eyebrow", "formatLabel"];
let applied = 0;
const missing = [];
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
  const patches = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  for (const [slug, patch] of Object.entries(patches)) {
    const article = bySlug.get(slug);
    if (!article) { missing.push(slug); continue; }
    for (const key of FIELDS) if (patch[key] !== undefined) article[key] = patch[key];
    delete article.quote; // generic placeholder quote removed from rewritten articles
    article.editorialReviewRequired = true; // human sign-off still pending
    article.verificationNote = "Rewritten with article-specific facts and direct source links. A human editor has not yet completed the final source check; use the linked reports as the primary record.";
    ledger.reviews[slug] = { status: "pending-editor-review", draftedAt: patch.updatedAt.slice(0, 10) };
    applied += 1;
  }
}
fs.writeFileSync(articlesPath, JSON.stringify(articles, null, 2) + "\n");
fs.writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2) + "\n");
console.log(`Applied ${applied} rewrites.${missing.length ? " Unknown slugs: " + missing.join(", ") : ""}`);
