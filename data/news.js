// Article and author content now lives in /public/data (articles.json, authors.json),
// mirroring the OS-Intel data layout. This module adapts that JSON into the flat
// shape the rest of the app already expects, so components don't need to change.
import articlesByCategory from "../public/data/articles.json" with { type: "json" };
import authorsData from "../public/data/authors.json" with { type: "json" };
import reviewLedger from "../public/data/editorial-review.json" with { type: "json" };
import { CATEGORY_MOVES, HELD_ARTICLES, WORLD_SLUGS } from "../lib/taxonomy.mjs";
import { ENFORCE_INDEX_ELIGIBILITY, PROTECTED_CLIENT_SLUGS, countBoilerplateParagraphs, countDirectSources } from "../lib/editorial.js";

export const authors = authorsData.authors;

function parseDdMmYyyy(value) {
  const [d, m, y] = value.split("/");
  return new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
}

// Rebuild the "sections" shape (id/heading/blocks) that the article page
// renders, from the JSON "content" block array. Each section keeps its
// paragraphs and images in the exact order they appear in the source JSON,
// so a section can contain any number of images interleaved with text.
function sectionsFromContent(content) {
  const sections = [];
  let current = null;

  const slugifyHeading = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  for (const block of content) {
    if (block.type === "heading") {
      current = { id: slugifyHeading(block.text), heading: block.text, blocks: [] };
      sections.push(current);
    } else if (block.type === "paragraph") {
      if (!current) {
        current = { id: `section-${sections.length + 1}`, heading: "", blocks: [] };
        sections.push(current);
      }
      current.blocks.push({ type: "paragraph", text: block.text, links: Array.isArray(block.links) ? block.links : [] });
    } else if (block.type === "image") {
      if (!current) {
        current = { id: `section-${sections.length + 1}`, heading: "", blocks: [] };
        sections.push(current);
      }
      current.blocks.push({
        type: "image",
        src: block.src,
        alt: block.alt || "",
        caption: block.caption || "",
      });
    }
    // "quote" blocks are not part of sections — the article page renders
    // article.quote separately after the first section.
  }

  return sections;
}

function buildArticles() {
  const all = [];
  const seenRoutes = new Set();
  const seenIds = new Set();
  for (const [category, items] of Object.entries(articlesByCategory)) {
    for (const item of items) {
      if (item.category !== category) throw new Error(`Mismatched article category: ${item.category}/${item.slug}`);
      if (item.isPublished === false || item.isPublished === "false") continue;
      // Held for editorial rework: no business/economic angle (see lib/taxonomy.mjs).
      if (HELD_ARTICLES[item.slug]) continue;
      // Primary category after the taxonomy review. The ID keeps the original
      // category so article IDs stay stable when an article is moved.
      const finalCategory = CATEGORY_MOVES[item.slug] || item.category;
      const route = `${finalCategory}/${item.slug}`;
      if (seenRoutes.has(route)) throw new Error(`Duplicate article route: ${route}`);
      seenRoutes.add(route);
      const id = `${category}-${item.id}`;
      if (seenIds.has(id)) throw new Error(`Duplicate article ID: ${id}`);
      seenIds.add(id);
      const publishedAt = item.publishedAt && Number.isFinite(Date.parse(item.publishedAt))
        ? new Date(item.publishedAt).toISOString() : parseDdMmYyyy(item.date).toISOString();
      const ledger = reviewLedger.reviews?.[item.slug];
      const reviewStatus = ledger?.status || item.editorialStatus;
      const reviewDate = ledger?.reviewedAt || item.reviewedAt;
      const reviewer = ledger?.reviewedBy || reviewLedger.reviewedBy || item.reviewedBy;
      const templated = countBoilerplateParagraphs(item.content) >= 3;
      const directSources = countDirectSources(item.sources);
      const ledgerEntryValid = Boolean(ledger) && ["verified", "corrected"].includes(reviewStatus) && Number.isFinite(Date.parse(reviewDate)) && Boolean(reviewer?.trim());
      // A ledger entry is honoured only when the article body is not generic boilerplate and
      // at least one source points to a specific report or document, not a homepage or search page.
      const unfinishedReview = item.editorialReviewRequired === true || /final editorial review|not yet (been )?(completed|verified)/i.test(item.verificationNote || "");
      const hasReview = ledgerEntryValid && !templated && directSources > 0 && !unfinishedReview;
      const isClientFeature = PROTECTED_CLIENT_SLUGS.includes(item.slug);
      all.push({
        id,
        slug: item.slug,
        title: item.title,
        category: finalCategory,
        region: WORLD_SLUGS.includes(item.slug) ? "World" : "U.S.",
        summary: item.excerpt,
        image: item.image,
        imageAlt: item.imageAlt,
        authorSlug: item.authorSlug,
        publishedAt,
        readTime: item.readTime,
        eyebrow: item.eyebrow,
        keyTakeaways: item.keyTakeaways,
        quote: item.quote,
        quoteAuthor: item.quoteAuthor,
        quoteContext: item.quoteContext,
        quoteSource: item.quoteSource,
        keywords: item.keywords,
        metaTitle: item.metaTitle,
        metaDescription: item.metaDescription,
        newsType: item.newsType,
        formatLabel: item.formatLabel,
        templated,
        directSourceCount: directSources,
        indexable: !ENFORCE_INDEX_ELIGIBILITY || isClientFeature || hasReview,
        // dateModified must never precede datePublished (some source records had it earlier).
        updatedAt: item.updatedAt && Date.parse(item.updatedAt) >= Date.parse(publishedAt) ? new Date(item.updatedAt).toISOString() : publishedAt,
        whyItMatters: item.whyItMatters,
        whatToWatch: item.whatToWatch,
        verificationNote: hasReview ? (ledger.note || "Sources checked by the Business Standard Editorial Desk.") : (templated || directSources === 0 ? "The sources for this summary have not been confirmed against the original reports. Treat it as a general summary, not a verified account." : "The Editorial Desk has not yet recorded a completed source check for this article. Treat linked sources as the primary record."),
        editorialStatus: hasReview ? reviewStatus : "pending",
        reviewedAt: hasReview ? new Date(reviewDate).toISOString() : null,
        reviewedBy: hasReview ? reviewer : null,
        editorialReviewRequired: !hasReview,
        sources: item.sources || [],
        sections: sectionsFromContent(item.content),
      });
    }
  }
  // Newest first, matching the original hand-authored ordering.
  return all.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

export const articles = buildArticles();

// Configured categories can exist before their first original article is added.
export const categories = Object.keys(articlesByCategory);

// Only posts explicitly published in this category belong in its feed.
export function getCategoryArticles(category) {
  if (!categories.includes(category)) return [];
  return articles.filter((article) => article.category === category);
}

export function getArticle(category, slug) {
  return articles.find(
    (article) => article.category === category.toLowerCase() && article.slug === slug,
  );
}

export function getAuthor(slug) {
  return authors.find((author) => author.slug === slug);
}

// Returns the article immediately before/after the given article in the
// global, newest-first `articles` list, so the article page can link to a
// "previous" and "next" story. Either side can be null at the ends of the
// list — callers should handle that (e.g. hide the missing side).
export function getAdjacentArticles(article) {
  const index = articles.findIndex(
    (item) => item.category === article.category && item.slug === article.slug,
  );
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index + 1 < articles.length ? articles[index + 1] : null,
    next: index - 1 >= 0 ? articles[index - 1] : null,
  };
}

export function formatDate(value) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export { categoryLabel, categoryUrlSlug, categoryFromUrlSlug } from "../lib/categories.js";

export function timeAgo(value) {
  const days = Math.max(0, Math.round((Date.now() - new Date(value).getTime()) / 86400000));
  if (days <= 0) return "Today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}