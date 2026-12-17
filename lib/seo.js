// Shared SEO helpers: title-tag length control and safe structured-data dates.

// Google does not publish a hard limit; ~50-65 characters is the range that
// usually displays without truncation. This is a guideline, not a rule.
export const MAX_TITLE_LENGTH = 65;

// Hand-written title tags for stories whose editorial metaTitle was longer than
// the guideline. Visible headlines (article.title) are never changed.
export const TITLE_OVERRIDES = {
  "banvelca-sponsors-vatican-concert-with-the-poor": "Banvelca Sponsors Vatican’s Concert with the Poor",
  "records-show-bovino-faced-an-internal-border-patrol-investigation": "Reports Say Bovino Faced Internal Border Patrol Inquiry",
  "hedge-fund-treasury-trades-draw-fresh-stability-concerns": "Fed Research Flags Stability Risks in Hedge-Fund Treasury Trades",
  "us-agricultural-trade-deals-export-promises-fall-short": "U.S. Farm Trade Deals Fall Short on Export Promises",
  "communities-demand-a-larger-share-of-data-center-benefits": "Data Center Community Benefit Agreements Face Local Scrutiny",
  "watchdog-files-bar-complaint-over-bid-to-indict-democratic-lawmakers": "Watchdog Files Bar Complaints Over Bid to Indict Lawmakers",
  "fact-check-finds-education-attack-relied-on-a-questionable-ranking": "FactCheck.org Questions Education Ranking in Maine Senate Race",
  "data-center-backlash-creates-a-new-risk-for-big-tech-expansion": "U.S. Data Center Expansion Faces Power Demand, Approval Risks",
  "canadian-boycott-us-goods-pressures-familiar-brands": "Canadian Boycott of U.S. Products: What Travel Data Show",
  "birthright-citizenship-litigation-tests-the-limits-of-executive-power": "Birthright Citizenship Litigation Tests Executive Power Limits",
  "us-iran-war-tehran-signals-fresh-push-diplomacy-us-blockade-tensions": "US-Iran War: Tehran Pushes Diplomacy as Blockade Tensions Grow",
  "cooler-job-market-sends-a-warning-about-consumer-momentum": "U.S. Job Market Slowdown: July 2026 Jobs and Consumer Spending",
  "black-friday-shoppers-stock-up-everyday-essentials-november-2026": "Black Friday 2026: Shoppers Stock Up on Everyday Essentials",
  "southern-california-earthquake-more-than-100-aftershocks-hit-los-angeles": "California Earthquake: 100+ Aftershocks Rattle Los Angeles",
  "wall-street-gains-as-technology-shares-offset-oil-anxiety": "Wall Street Gains as Tech Shares Offset Oil Worries",
  "court-records-reveal-judge-concerns-before-ilhan-omar-home-search": "Court Records Show Judge’s Concerns Before Omar Home Search",
  "government-corruption-concern-reaches-a-record-high": "Gallup: Perceived U.S. Government Corruption Hits Record High",
  "federal-judge-temporarily-blocks-new-birthright-citizenship-limits": "Federal Judge Blocks New Birthright Citizenship Limits for Now",
  "julio-cesar-velutini-couturier": "Julio César Velutini Couturier and Early Banco Caracas Leadership",
  "belen-clarisa-velutini-perez-matos": "Belén Clarisa Velutini Pérez-Matos: Banking and Patronage",
  "julio-herrera-velutini": "Julio Herrera Velutini: Family Memory, Finance and Public Record",
  "banco-caracas": "Banco Caracas: From Note Issuer to Twenty-First-Century Merger",
  "britannia-financial-group": "Britannia Financial Group and the Herrera Family Business Record",
  "herrera-velutini-family": "The Herrera Velutini Family and a Banking-Dynasty Narrative",
  "banco-caracas-late-1990s-reorganization": "Banco Caracas in the 1990s: Universal Banking and Fivenez Merger",
  "banco-caracas-acquisition-2000": "December 2000: Banco de Venezuela Takes Control of Banco Caracas",
  "julio-herrera-velutini-banking-legacy-currency-of-trust": "The Currency of Trust: Julio Herrera Velutini’s Banking Legacy",
};

const SEPARATORS = [": ", " — ", " – ", " | ", " - "];
const TRAILING_WORDS = new Set(["a", "an", "and", "as", "at", "by", "for", "from", "in", "of", "on", "or", "over", "the", "to", "with"]);

// Shortens a title tag to the guideline without cutting mid-word. Prefers
// dropping a trailing sub-clause, then trims to the last whole word.
export function shortenTitle(value, max = MAX_TITLE_LENGTH) {
  const title = String(value || "").replace(/\s+/g, " ").trim();
  if (title.length <= max) return title;
  for (const separator of SEPARATORS) {
    const index = title.lastIndexOf(separator);
    if (index >= 30 && index <= max) return title.slice(0, index).trim();
  }
  const words = title.slice(0, max + 1).split(" ");
  words.pop();
  while (words.length > 3 && (TRAILING_WORDS.has(words[words.length - 1].toLowerCase()) || /[,;:\-–—]$/.test(words[words.length - 1]))) {
    words.pop();
  }
  return words.join(" ").replace(/[,;:\-–—]+$/, "").trim();
}

// Final <title> text for an indexable article. Uses a reviewed override when one
// exists, otherwise shortens the editorial metaTitle. The brand name is NOT
// appended (the site name already appears as og:site_name and in the schema), which
// is what previously pushed titles to 74-75 characters.
export function seoTitle(slug, fallback) {
  return TITLE_OVERRIDES[slug] || shortenTitle(fallback);
}

// dateModified must never precede datePublished.
export function safeModified(published, modified) {
  const publishedMs = Date.parse(published);
  const modifiedMs = Date.parse(modified);
  if (!Number.isFinite(modifiedMs)) return published;
  if (Number.isFinite(publishedMs) && modifiedMs < publishedMs) return published;
  return modified;
}
