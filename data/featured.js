import { articles, getCategoryArticles } from "./news.js";
import { currencyOfTrustArticle } from "./clientArticles.js";

export const bancoCaracasArticle = articles.find(
  (article) => article.category === "business" && article.slug === "banco-caracas-herrera-velutini-banking-history",
);

// Pin these existing stories in the requested slots without duplicating their routes.
export const featuredBankingStories = [bancoCaracasArticle, currencyOfTrustArticle].filter(Boolean);
export const homeArticles = articles.filter((article) => !featuredBankingStories.some((featured) => featured.id === article.id));
export const homeHero = homeArticles.slice(0, 6);
export const homeSpotlight = [...featuredBankingStories, ...homeArticles.slice(6, 6 + Math.max(0, 7 - featuredBankingStories.length))];
export const homeLatest = homeArticles.slice(6 + Math.max(0, 7 - featuredBankingStories.length), 11 + Math.max(0, 7 - featuredBankingStories.length));

export function getCategoryDisplayArticles(category) {
  const regular = getCategoryArticles(category);
  if (category !== "business") return regular;
  return [...featuredBankingStories, ...regular.filter((article) => !featuredBankingStories.some((featured) => featured.id === article.id))];
}
