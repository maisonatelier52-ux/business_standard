// Records a completed editorial source check in public/data/editorial-review.json.
// An article only shows "Checked by Business Standard Editorial Desk" after it is
// listed here, so run this ONLY for articles whose sources were really opened and
// compared with the text (facts, figures, dates, quotations).
//
//   node scripts/mark-reviewed.mjs slug-one slug-two          -> status "verified"
//   node scripts/mark-reviewed.mjs --corrected slug-one       -> status "corrected"
//   node scripts/mark-reviewed.mjs --csv REVIEW-QUEUE.csv     -> every row whose
//        "checked" column is "yes" (status column: verified or corrected)
import { readFileSync, writeFileSync } from "node:fs";

const ledgerPath = new URL("../public/data/editorial-review.json", import.meta.url);
const articlesPath = new URL("../public/data/articles.json", import.meta.url);
const ledger = JSON.parse(readFileSync(ledgerPath, "utf8"));
const known = new Set(Object.values(JSON.parse(readFileSync(articlesPath, "utf8"))).flat().map((a) => a.slug));
const today = new Date().toISOString().slice(0, 10);

const args = process.argv.slice(2);
let status = "verified";
const jobs = [];
const csvAt = args.indexOf("--csv");
if (csvAt !== -1) {
  const lines = readFileSync(args[csvAt + 1], "utf8").split(/\r?\n/).slice(1).filter(Boolean);
  for (const line of lines) {
    const cells = line.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"'));
    if ((cells[7] || "").trim().toLowerCase() === "yes") jobs.push([cells[1], (cells[8] || "verified").trim() || "verified", cells[9] || ""]);
  }
} else {
  for (const arg of args) {
    if (arg === "--corrected") status = "corrected";
    else jobs.push([arg, status, ""]);
  }
}
if (!jobs.length) { console.error("Nothing to record."); process.exit(1); }
for (const [slug, st, note] of jobs) {
  if (!known.has(slug)) { console.error(`Unknown slug: ${slug}`); process.exit(1); }
  if (!["verified", "corrected"].includes(st)) { console.error(`Bad status for ${slug}: ${st}`); process.exit(1); }
  ledger.reviews[slug] = { status: st, reviewedAt: today, ...(note ? { note } : {}) };
}
writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2) + "\n");
console.log(`Recorded ${jobs.length} review(s) dated ${today}.`);
