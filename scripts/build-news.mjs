// Import one individually written, editor-reviewed story. No template generation.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
const input = process.argv[2];
if (!input) { console.error("Usage: node scripts/build-news.mjs path/to/reviewed-article.json"); process.exit(1); }
const target = new URL("../public/data/articles.json", import.meta.url);
const library = JSON.parse(await readFile(target, "utf8"));
const story = JSON.parse(await readFile(resolve(input), "utf8"));
const authors = JSON.parse(await readFile(new URL("../public/data/authors.json", import.meta.url), "utf8")).authors;
const fail = (message) => { throw new Error(message); };
const categoryKey = story.category;
if (!Object.hasOwn(library, categoryKey)) fail("Unknown category");
if (story.secondaryCategories?.length) fail("Use the primary category only; secondary category feeds are disabled");
delete story.secondaryCategories;
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(story.slug || "")) fail("Invalid slug");
if (!authors.some(a => a.slug === story.authorSlug)) fail("Unknown author");
for (const field of ["title", "metaTitle", "metaDescription", "excerpt", "image", "imageAlt", "date", "verificationNote"]) if (typeof story[field] !== "string" || !story[field].trim()) fail(`Missing ${field}`);
if (!/^\d{2}\/\d{2}\/\d{4}$/.test(story.date)) fail("Use DD/MM/YYYY publication date");
const [d,m,y] = story.date.split("/").map(Number); const published = new Date(Date.UTC(y,m-1,d));
if (published.getUTCDate() !== d || published.getUTCMonth() !== m-1 || published.getUTCFullYear() !== y) fail("Invalid publication date");
if (!Array.isArray(story.content) || !story.content.some(b => b.type === "paragraph" && b.text?.trim())) fail("Original article body required");
if (!Array.isArray(story.sources) || !story.sources.length || story.sources.some(s => { try { const u = new URL(s.url); return u.protocol !== "https:" || u.pathname === "/" || u.hostname === "news.google.com" || !s.name?.trim(); } catch { return true; } })) fail("Supply direct HTTPS source documents, not search indexes or publisher homepages");
if (story.editorialReviewRequired || !([true, "true"].includes(story.isPublished))) fail("Only import reviewed, approved articles");
if (library[categoryKey].some(a => a.slug === story.slug || String(a.id) === String(story.id))) fail("Duplicate slug or ID; edit an existing record explicitly");
await writeFile(target, `${JSON.stringify({...library, [categoryKey]: [...library[categoryKey], story]}, null, 2)}\n`);
console.log(`Imported ${story.category}/${story.slug}`);
