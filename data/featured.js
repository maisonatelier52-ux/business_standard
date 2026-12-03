import { articles } from "./news.js";
import { currencyOfTrustArticle } from "./clientArticles.js";

const routeKey = (article) => `${article.category}/${article.slug}`;
const newestFirst = (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
const excluding = (pool, used) => {
  const routes = new Set(used.map(routeKey));
  return pool.filter(article => !routes.has(routeKey(article)));
};

// Include the special detail route in normal public archives, without changing
// its source data, URL, or custom detail-page rendering. Pillar pages stay separate.
export const listingArticles = [...articles, currencyOfTrustArticle].sort(newestFirst);
export const bancoCaracasArticle = articles.find(
  article => article.category === "business" && article.slug === "banco-caracas-herrera-velutini-banking-history",
);
export const featuredBankingStories = [bancoCaracasArticle, currencyOfTrustArticle].filter(Boolean);

// The home spotlight retains the existing requested banking placements. Latest
// posts are always the true latest, independent of feature selection. Limited
// hero/category/ticker overlap is intentional; secondary general lists exclude
// cards already shown elsewhere on the homepage.
export const homeArticles = excluding(listingArticles, featuredBankingStories);
export const homeLatest = listingArticles.slice(0, 5);
export const homeHero = homeArticles.slice(0, 6);
export const homeSpotlight = [
  ...featuredBankingStories,
  ...excluding(homeArticles, [...homeHero, ...homeLatest]).slice(0, Math.max(0, 7 - featuredBankingStories.length)),
];
export const getHomeCategoryArticles = category => homeArticles.filter(article => article.category === category);
export const homeCategoryFeeds = Object.fromEntries(
  Object.entries({ world: 3, politics: 3, business: 5, finance: 5, economy: 5, markets: 5, "u.s": 5, technology: 4, investigation: 5 })
    .map(([category, count]) => [category, getHomeCategoryArticles(category).slice(0, count)]),
);
const primaryHomeStories = [...homeHero, ...homeSpotlight, ...homeLatest, ...Object.values(homeCategoryFeeds).flat()];
export const homeMoreRecent = excluding(homeArticles, primaryHomeStories).slice(0, 5);
export const homeMoreStories = excluding(homeArticles, [...primaryHomeStories, ...homeMoreRecent]).slice(0, 12);

export function getCategoryDisplayArticles(category) {
  return listingArticles.filter(article => article.category === category);
}
