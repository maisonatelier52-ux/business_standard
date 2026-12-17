// Editorial-integrity rules shared by the article builder, sitemaps and audit script.

// Client features. Their content, design and indexing are never altered by the rules below.
export const PROTECTED_CLIENT_SLUGS = [
  "banco-caracas-herrera-velutini-banking-history",
  "julio-herrera-velutini-banking-legacy-currency-of-trust",
  "founders-family-history-banco-caracas-velutini",
  "banvelca-sponsors-vatican-concert-with-the-poor",
];

// When true, an article is indexable (robots + XML sitemaps) only after a real,
// consistent source check. Set to false to index every published article again.
export const ENFORCE_INDEX_ELIGIBILITY = true;

// Generic paragraphs that appear word-for-word across the templated articles.
const BOILERPLATE_STARTS = [
  "Timing changes the meaning of this story.",
  "The practical stakes can include public spending",
  "Several questions remain open. The next official document",
  "The next update should be judged by evidence, not volume.",
  "Watch for dated documents, named decision-makers",
  "The available reporting supports the broad development described above",
  "For U.S. readers, the story belongs in the",
];

export function countBoilerplateParagraphs(content = []) {
  return content.filter(
    (block) => block.type === "paragraph" && BOILERPLATE_STARTS.some((start) => block.text?.startsWith(start)),
  ).length;
}

// Publisher home pages and search-result pages are not evidence for a specific claim.
export function isWeakSourceUrl(url = "") {
  if (/news\.google\.com\/search/i.test(url)) return true;
  try {
    const { pathname } = new URL(url);
    return pathname === "/" || pathname === "" || /^\/(news|us|newshour|world|business)\/?$/i.test(pathname);
  } catch {
    return true;
  }
}

export function countDirectSources(sources = []) {
  return sources.filter((source) => !isWeakSourceUrl(source.url)).length;
}

const FORMAT_LABELS = {
  news: "News brief",
  breaking: "News brief",
  explainer: "Explainer",
  analysis: "Analysis",
  feature: "Feature",
  opinion: "Opinion",
  sponsored: "Sponsored",
};

// One accurate format label used on cards, article pages and structured data.
export function formatLabel(article) {
  return article.formatLabel || FORMAT_LABELS[article.newsType] || "News brief";
}