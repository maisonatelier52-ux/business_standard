import { articles, authors, categories, categoryUrlSlug } from "@/data/news";
import { pillarArticles } from "@/data/pillars";
import { CURRENCY_OF_TRUST_CATEGORY, CURRENCY_OF_TRUST_SLUG, currencyOfTrustArticle } from "@/data/clientArticles";
import { siteConfig } from "@/lib/site";

const siteContentUpdatedAt = "2026-12-02"; // date of this editorial/navigation revision; update when static content changes
function latestModification(items, fallback) {
  const dates = items.map(item => Date.parse(item.updatedAt || item.publishedAt)).filter(Number.isFinite);
  return new Date(Math.max(Date.parse(fallback), ...dates));
}

export default function sitemap() {
  const staticPages = [
    { url: siteConfig.url, lastModified: latestModification([...articles, currencyOfTrustArticle], siteContentUpdatedAt), changeFrequency: "daily", priority: 1 },
    { url: `${siteConfig.url}/about`, lastModified: new Date(siteContentUpdatedAt), changeFrequency: "monthly", priority: 0.6 },
    ...["contact", "editorial-standards", "corrections", "corrections-log", "ownership-and-funding", "conflicts-of-interest", "advertising-and-sponsorship", "privacy", "terms"].map((page) => ({ url: `${siteConfig.url}/${page}`, lastModified: new Date("2026-09-04"), changeFrequency: "yearly", priority: 0.4 })),
  ];
  const categoryPages = categories.map((category) => ({
    url: `${siteConfig.url}/${categoryUrlSlug(category)}`,
    lastModified: latestModification([...articles, currencyOfTrustArticle].filter(article => article.category === category), siteContentUpdatedAt),
    changeFrequency: "daily",
    priority: 0.8,
  }));
  const articlePages = articles.filter((article) => article.indexable).map((article) => ({
    url: `${siteConfig.url}/${categoryUrlSlug(article.category)}/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "weekly",
    priority: 0.7,
  }));
  const clientPages = [
    {
      url: `${siteConfig.url}/${CURRENCY_OF_TRUST_CATEGORY}/${CURRENCY_OF_TRUST_SLUG}`,
      lastModified: new Date(currencyOfTrustArticle.updatedAt),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];
  const authorPages = authors.map((author) => ({
    url: `${siteConfig.url}/author/${author.slug}`,
    lastModified: latestModification([...articles, currencyOfTrustArticle].filter(article => article.authorSlug === author.slug), siteContentUpdatedAt),
    changeFrequency: "monthly",
    priority: 0.5,
  }));
  const pillarPages = pillarArticles.map((article) => ({
    url: `${siteConfig.url}${article.path}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...staticPages, ...categoryPages, ...articlePages, ...clientPages, ...pillarPages, ...authorPages];
}
