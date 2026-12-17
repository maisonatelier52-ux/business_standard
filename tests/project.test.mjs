import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { registerHooks } from "node:module";
import { articles, categories, getAuthor, categoryUrlSlug, getArticle, getCategoryArticles } from "../data/news.js";
import { pillarArticles } from "../data/pillars.js";
import { currencyOfTrustArticle } from "../data/clientArticles.js";
import { bancoCaracasArticle, featuredBankingStories, homeHero, homeSpotlight, homeLatest, homeMoreRecent, homeMoreStories, homeCategoryFeeds, listingArticles, getCategoryDisplayArticles } from "../data/featured.js";
import { navCategories, siteConfig } from "../lib/site.js";
import robots from "../app/robots.js";
import { getPage, pageUrl } from "../lib/pagination.js";
import nextConfig from "../next.config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// Next resolves @/ via jsconfig.json. Mirror that resolution only for standalone Node tests.
const aliasHooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const localPath = path.join(root, `${specifier.slice(2)}.js`);
      return nextResolve(pathToFileURL(localPath).href, context);
    }
    return nextResolve(specifier, context);
  },
});
const { default: sitemap } = await import("../app/sitemap.js");
aliasHooks.deregister();
const removedRoutes = [
  "business/fednow-intermediary-banks-final-rule-december-2026",
  "finance/fed-bank-supervision-stress-testing-bowman-december-2026",
  "finance/us-personal-income-consumer-spending-october-2026"
];
const restoredRoutes = [
  "business/canadian-boycott-us-goods-pressures-familiar-brands",
  "business/data-center-backlash-creates-a-new-risk-for-big-tech-expansion",
  "economy/cooler-job-market-sends-a-warning-about-consumer-momentum",
  "economy/wider-trade-deficit-complicates-the-economic-outlook",
  "technology/nvidia-jensen-huang-affair-alleged-chinese-spy-washington-fallout"
];
const required = ["business", "economy", "finance", "markets", "technology", "investigation"];
const requiredLabels = ["Companies & Business", "Economy & Public Policy", "Banking & Finance", "Markets", "Technology & AI", "Public Records & Accountability"];

test("publishes the requested categories in navigation order", () => {
  assert.deepEqual(categories, required);
  assert.deepEqual(navCategories, requiredLabels);
  assert.ok(articles.length >= required.length);
  for (const category of required) assert.ok(getCategoryArticles(category).length > 0, `${category} has no stories`);
});

test("category feeds contain only primary-category posts, and correct canonical category URLs", () => {
  const urls = sitemap().map(entry => entry.url);
  for (const category of categories) {
    assert.ok(urls.includes(`${siteConfig.url}/${categoryUrlSlug(category)}`));
    assert.deepEqual(getCategoryArticles(category), articles.filter(article => article.category === category));
    for (const article of getCategoryArticles(category)) {
      assert.equal(getArticle(category, article.slug), article);
      assert.equal(urls.includes(`${siteConfig.url}/${categoryUrlSlug(category)}/${article.slug}`), article.indexable);
    }
  }
});

test("banking stories remain featured on home and appear once in the normal chronological Business archive", async () => {
  assert.ok(bancoCaracasArticle);
  assert.deepEqual(homeSpotlight.slice(0, 2), [bancoCaracasArticle, currencyOfTrustArticle]);
  const business = getCategoryDisplayArticles("business");
  assert.deepEqual(featuredBankingStories, [bancoCaracasArticle, currencyOfTrustArticle]);
  assert.deepEqual(business, [...getCategoryArticles("business"), currencyOfTrustArticle].sort((a,b) => Date.parse(b.publishedAt)-Date.parse(a.publishedAt)));
  assert.ok(business.slice(4).includes(currencyOfTrustArticle));
  assert.ok(business.slice(4).includes(bancoCaracasArticle));
  const categoryPage = await readFile(path.join(root,"app/[category]/page.jsx"),"utf8");
  assert.doesNotMatch(categoryPage, /featured-banking-heading|Featured banking stories/);
  assert.match(categoryPage, /More \{label\} posts/);
  assert.ok(business.every((a, i) => i === 0 || Date.parse(business[i - 1].publishedAt) >= Date.parse(a.publishedAt)), "business archive is newest-first");
  assert.equal(new Set(business.map(a => a.id)).size, business.length);
  assert.deepEqual(new Set(business.filter(a => a.id !== currencyOfTrustArticle.id).map(a => a.id)), new Set(getCategoryArticles("business").map(a => a.id)));
  const home = [...homeHero, ...homeSpotlight];
  assert.deepEqual(homeLatest, listingArticles.slice(0, 5));
  assert.equal(new Set(home.map(a => a.id)).size, home.length);
  assert.equal(homeSpotlight.length, 7);
  assert.equal(homeHero.length, 6);
});

test("removed categories and articles are absent from navigation, data and sitemap", async () => {
  const removed = new Set(["health", "sport", "sports"]);
  assert.ok(categories.every(category => !removed.has(category)));
  assert.ok(articles.every(article => !removed.has(article.category)));
  assert.ok(sitemap().every(entry => !removed.has(new URL(entry.url).pathname.split("/")[1])));
  for (const category of removed) assert.deepEqual(getCategoryArticles(category), []);
  for (const image of ["health.png", "sport.png"]) await assert.rejects(access(path.join(root, "public", "og", image)));
});

test("published article routes, IDs, metadata and image files are valid", async () => {
  const seen = new Set();
  const ids = new Set();
  for (const article of articles) {
    const key = `${article.category}/${article.slug}`;
    assert.ok(!seen.has(key), `duplicate route ${key}`);
    seen.add(key);
    assert.ok(!ids.has(article.id), `duplicate id ${article.id}`);
    ids.add(article.id);
    assert.ok(getAuthor(article.authorSlug), `${key} missing author`);
    assert.ok(article.metaTitle?.trim() && article.metaDescription?.trim());
    assert.doesNotMatch(article.metaTitle, /JournoPulse|\.\.\.$/i);
    const words = article.sections.flatMap((section) => section.blocks).filter((block) => block.type === "paragraph").flatMap((block) => block.text.trim().split(/\s+/)).length;
    assert.ok(words > 0, `${key} missing body`);
    assert.ok(article.sources.length >= 1, `${key} needs sources`);
    assert.ok(article.sources.every((source) => /^https:\/\//.test(source.url)));
    assert.ok(article.verificationNote?.trim(), `${key} needs a verification note`);
    assert.match(article.image, /^\/images\/.+\.(webp|png|jpe?g|svg)$/i);
    await access(path.join(root, "public", article.image));
    for (const section of article.sections) for (const block of section.blocks) if (block.type === "image") await access(path.join(root, "public", block.src));
  }
});

test("branding, domain metadata and article Open Graph are correct", async () => {
  assert.equal(siteConfig.name, "Business Standard");
  assert.equal(siteConfig.url, "https://www.businessstandard.org");
  const [layout, category, article] = await Promise.all([
    readFile(path.join(root, "app/layout.jsx"), "utf8"),
    readFile(path.join(root, "app/[category]/page.jsx"), "utf8"),
    readFile(path.join(root, "app/[category]/[slug]/page.jsx"), "utf8"),
  ]);
  assert.match(layout, /\/og\/home\.(png|webp)/);
  assert.match(category, /\/og\/home\.(png|webp)/);
  assert.match(article, /article\.image/);
  assert.match(article, /"@type": "NewsArticle"/);
});

test("required trust and legal pages exist", async () => {
  for (const page of ["about", "contact", "editorial-standards", "corrections", "corrections-log", "ownership-and-funding", "conflicts-of-interest", "advertising-and-sponsorship", "privacy", "terms"]) {
    await access(path.join(root, "app", page, "page.jsx"));
  }
  for (const card of ["home", "about", "business", "economy", "finance", "markets", "technology", "investigation"]) {
    await access(path.join(root, "public", "og", `${card}.png`));
  }
  await access(path.join(root, "public", "og", "home.webp"));
  await access(path.join(root, "public", "favicon.svg"));
});

test("search and newsletter controls are wired to client-side behavior", async () => {
  const [header, newsletter, signup] = await Promise.all([
    readFile(path.join(root, "components/Header.jsx"), "utf8"),
    readFile(path.join(root, "components/Newsletter.jsx"), "utf8"),
    readFile(path.join(root, "lib/newsletter.js"), "utf8"),
  ]);

  assert.match(header, /onClick=\{\(\) => setSearchOpen\(true\)\}/);
  assert.match(header, /onSubmit=/);
  assert.match(header, /submitNewsletterSignup/);
  assert.match(newsletter, /submitNewsletterSignup/);
  assert.match(signup, /NEXT_PUBLIC_NEWSLETTER_ENDPOINT/);
  assert.match(signup, /localStorage\.setItem/);
});

test("Banco Caracas page keeps focused metadata and authoritative visible sources", async () => {
  const bancoCaracas = articles.find((article) => article.slug === "banco-caracas-herrera-velutini-banking-history");
  assert.ok(bancoCaracas);
  assert.equal(bancoCaracas.metaTitle, "Banco Caracas: History, Ownership and 2000 Acquisition");
  assert.match(bancoCaracas.metaDescription, /founded in 1890 and acquired by Banco de Venezuela in 2000/i);
  assert.ok(bancoCaracas.sources.length >= 4);
  assert.ok(bancoCaracas.sources.every((source) => !source.url.includes("wikipedia.org")));

  const [articlePage, specialArticle, authorPage] = await Promise.all([
    readFile(path.join(root, "app/[category]/[slug]/page.jsx"), "utf8"),
    readFile(path.join(root, "components/clientNewsarticle.jsx"), "utf8"),
    readFile(path.join(root, "app/author/[slug]/page.jsx"), "utf8"),
  ]);
  assert.match(articlePage, /wordCount: articleWordCount/);
  assert.match(articlePage, /isPartOf:/);
  assert.match(articlePage, /"@type": "BreadcrumbList"/);
  assert.match(articlePage, /const bancoCaracasId =/);
  assert.match(articlePage, /alternateName: "Banco de Caracas"/);
  assert.doesNotMatch(articlePage, /languages: \{ en: url/);
  assert.match(authorPage, /"@type": "ProfilePage"/);
  assert.match(specialArticle, /Sources &amp; documents/);
});

test("Banco Caracas pillar library stays complete, private to detail routes and fully illustrated", async () => {
  assert.equal(pillarArticles.length, 15);

  const seenPaths = new Set();
  for (const pillar of pillarArticles) {
    assert.ok(!seenPaths.has(pillar.path), `duplicate pillar route ${pillar.path}`);
    seenPaths.add(pillar.path);
    assert.equal(pillar.path, `/${pillar.category}/${pillar.slug}`);
    assert.ok(pillar.wordCount > 0, `${pillar.path} missing body`);
    assert.ok(pillar.paragraphs.length > 0, `${pillar.path} needs a complete article body`);
    assert.ok(pillar.sources.length >= 2, `${pillar.path} needs sources`);
    assert.ok(pillar.sources.every((source) => /^https:\/\//.test(source.url)));
    assert.match(pillar.image, /^\/images\/illustrations\/pillars\/.+\.webp$/);
    await access(path.join(root, "public", pillar.image));

    assert.ok(
      !articles.some((article) => article.slug === pillar.slug),
      `${pillar.path} must not enter homepage or category news feeds`,
    );
  }

  const [articlePage, specialArticle, pillarArticle, sitemap] = await Promise.all([
    readFile(path.join(root, "app/[category]/[slug]/page.jsx"), "utf8"),
    readFile(path.join(root, "components/clientNewsarticle.jsx"), "utf8"),
    readFile(path.join(root, "components/PillarNewsarticle.jsx"), "utf8"),
    readFile(path.join(root, "app/sitemap.js"), "utf8"),
  ]);

  assert.match(articlePage, /getPillarArticle/);
  assert.match(articlePage, /getRelatedPillars\(pillarArticle, 2\)/);
  assert.match(articlePage, /\.\.\.pillarArticles\.map/);
  assert.match(specialArticle, /pillarLinkTerms/);
  assert.match(pillarArticle, /Related Features/);
  assert.match(sitemap, /pillarArticles\.map/);
});


test("single sitemap contains unique canonical, published URLs and valid dates", () => {
  const entries = sitemap();
  const urls = entries.map(e => e.url);
  assert.equal(urls.length, new Set(urls).size);
  assert.ok(urls.every(url => (url === siteConfig.url || url.startsWith(`${siteConfig.url}/`)) && !url.includes("/_next/")));
  assert.equal(urls.filter(url => url === siteConfig.url).length, 1);
  assert.ok(entries.every(entry => Number.isFinite(entry.lastModified.getTime()) && entry.priority >= 0 && entry.priority <= 1 && typeof entry.changeFrequency === "string"));
  for (const a of articles) assert.equal(urls.includes(`${siteConfig.url}/${categoryUrlSlug(a.category)}/${a.slug}`), a.indexable);
  assert.ok(!urls.some(url => url.endsWith("/canadian-boycott-of-u-s-goods-pressures-familiar-brands")));
  assert.ok(!urls.some(url => url.endsWith("/ballot-screening-system-draws-questions-about-court-compliance")));
  for (const entry of entries) if (entry.lastModified) assert.ok(Number.isFinite(entry.lastModified.getTime()));
  assert.deepEqual(robots().sitemap, [`${siteConfig.url}/sitemap.xml`, `${siteConfig.url}/news-sitemap.xml`]);
  assert.ok(!robots().rules.disallow.some(path => path.includes("_next")));
});

test("pagination canonical helpers normalize malformed and out-of-range values", () => {
  assert.equal(getPage("2", 5), 2);
  assert.equal(getPage("999", 5), 5);
  assert.equal(getPage("1.5", 5), 1);
  assert.equal(getPage(["2", "3"], 5), 1);
  assert.equal(pageUrl("/business", 1), "/business");
  assert.equal(pageUrl("/business", 2), "/business?page=2");
});

test("only the three requested stories remain removed; all five restored stories are published and in the sitemap", async () => {
  const raw = JSON.parse(await readFile(path.join(root, "public/data/articles.json"), "utf8"));
  const rawRoutes = new Set(Object.values(raw).flat().map(article => `${categoryUrlSlug(article.category)}/${article.slug}`));
  const publishedRoutes = new Set(articles.map(article => `${categoryUrlSlug(article.category)}/${article.slug}`));
  const sitemapUrls = new Set(sitemap().map(entry => entry.url));
  for (const route of removedRoutes) {
    assert.ok(!rawRoutes.has(route), `${route} remains in raw data`);
    assert.ok(!publishedRoutes.has(route), `${route} remains published`);
    assert.ok(!sitemapUrls.has(`${siteConfig.url}/${route}`), `${route} remains in sitemap`);
    const [category, slug] = route.split("/");
    assert.equal(getArticle(category, slug), undefined);
    assert.ok(![...homeHero, ...homeSpotlight, ...homeLatest, ...getCategoryDisplayArticles(category)].some(article => article.slug === slug));
  }
  for (const route of restoredRoutes) {
    // Articles can be moved between categories by lib/taxonomy.mjs, so raw data is checked by slug.
    assert.ok([...rawRoutes].some(raw => raw.endsWith(`/${route.split("/")[1]}`)), `${route} missing in raw data`);
    assert.ok(publishedRoutes.has(route), `${route} is not published`);
    assert.ok(sitemapUrls.has(`${siteConfig.url}/${route}`), `${route} missing in sitemap`);
    const [category, slug] = route.split("/");
    const article = getArticle(category, slug);
    assert.ok(article, `${route} detail unavailable`);
    assert.ok(getCategoryArticles(category).includes(article));
    assert.ok(getCategoryDisplayArticles(category).includes(article));
  }
  assert.ok(getCategoryArticles("economy").length >= 4);
  assert.ok(getCategoryArticles("markets").length >= 4);
});

test("no redirect points to a removed article or another unavailable sitemap URL", async () => {
  const redirects = nextConfig.redirects ? await nextConfig.redirects() : [];
  const sitemapUrls = new Set(sitemap().map(entry => entry.url));
  for (const redirect of redirects) {
    assert.ok(!removedRoutes.includes(redirect.destination.replace(/^\//, "")));
    const target = articles.find(a => `/${categoryUrlSlug(a.category)}/${a.slug}` === redirect.destination);
    if (!target || target.indexable) assert.ok(sitemapUrls.has(siteConfig.url + redirect.destination));
  }
  assert.ok(redirects.some(redirect => redirect.source === "/business/canadian-boycott-of-u-s-goods-pressures-familiar-brands" && redirect.destination === "/business/canadian-boycott-us-goods-pressures-familiar-brands" && redirect.permanent === true));
});


test("QC: Buffett quotation provenance, editorial state and contextual links", async () => {
  const { splitLinkedText } = await import("../lib/article-links.js");
  const article = getArticle("business", "warren-buffett-death-berkshire-hathaway-future");
  assert.equal(article.quoteAuthor, "Warren Buffett");
  assert.equal(article.quoteContext, "Letter to shareholders, September 18, 2026");
  assert.equal(article.quoteSource, "https://www.berkshirehathaway.com/news/sep1826.pdf");
  assert.ok(["pending", "verified", "corrected"].includes(article.editorialStatus));
  assert.equal(article.reviewedAt === null, article.editorialStatus === "pending");
  assert.equal(article.reviewedBy === null, article.editorialStatus === "pending");
  assert.ok(article.sources.some(s => s.url === "https://www.berkshirehathaway.com/news/dec0126.pdf"));
  assert.ok(article.sources.some(s => s.url.includes("sec.gov/Archives/")));
  const paths = new Set(articles.map(a => `/${categoryUrlSlug(a.category)}/${a.slug}`));
  const linked = article.sections.flatMap(s => s.blocks).find(b => b.links?.length);
  assert.ok(linked);
  assert.ok(linked.links.every(link => paths.has(link.href)));
  const segments = splitLinkedText(linked.text, linked.links, paths);
  assert.equal(segments.map(p => p.text).join(""), linked.text);
  assert.equal(segments.filter(p => p.href).length, linked.links.length);
  assert.deepEqual(splitLinkedText("test", [{text:"test",href:"javascript:alert(1)"}], paths), [{text:"test"}]);
  const page = await readFile(path.join(root,"app/[category]/[slug]/page.jsx"),"utf8");
  assert.match(page,/article\.quoteAuthor/);
  assert.match(page,/article\.reviewedAt/);
  assert.doesNotMatch(page,/Reviewed \{formatDate\(article\.updatedAt\)\}/);
  assert.match(page,/isAccessibleForFree: true/);
});

test("QC: newest-first ordering, all nine December 2 articles in the single sitemap", async () => {
  for (let i=1;i<articles.length;i++) assert.ok(Date.parse(articles[i-1].publishedAt) >= Date.parse(articles[i].publishedAt));
  const todays = articles.filter(a => a.publishedAt.startsWith("2026-12-02"));
  assert.equal(todays.length, 9);
  const entries = sitemap();
  assert.deepEqual(entries, sitemap());
  for (const a of todays) {
    // Sitemap membership follows editorial eligibility (see lib/editorial.js).
    assert.equal(entries.some(e => e.url === `${siteConfig.url}/${categoryUrlSlug(a.category)}/${a.slug}`), a.indexable);
  }
  // The homepage shows only a limited number of cards; the newest story must always be on it.
  assert.ok([...homeHero,...homeSpotlight,...homeLatest].includes(articles[0]));
  assert.deepEqual(robots().sitemap, [`${siteConfig.url}/sitemap.xml`, `${siteConfig.url}/news-sitemap.xml`]);
  await access(path.join(root, "app/news-sitemap.xml/route.js")); // Google News sitemap route is intentionally present
});

test("QC: lazy search, safe JSON-LD and truthful clipboard/review labels", async () => {
  const { serializeJsonLd } = await import("../lib/json-ld.js");
  assert.equal(JSON.parse(serializeJsonLd({text:"</script>"})).text, "</script>");
  assert.ok(!serializeJsonLd({text:"</script>"}).includes("<"));
  const header = await readFile(path.join(root,"components/Header.jsx"),"utf8");
  const layout = await readFile(path.join(root,"app/layout.jsx"),"utf8");
  const share = await readFile(path.join(root,"components/ShareRow.jsx"),"utf8");
  assert.doesNotMatch(header,/90 stories source-reviewed/);
  assert.match(header,/fetch\("\/api\/search-index"/);
  assert.doesNotMatch(layout,/searchItems=/);
  assert.match(header,/useDialogFocus/);
  assert.match(share,/Copy failed/);
  await access(path.join(root,"app/api/search-index/route.js"));
});


test("QC: search endpoint returns the compact published index", async () => {
  const { GET } = await import("../app/api/search-index/route.js");
  const response = GET();
  assert.equal(response.status, 200);
  const index = await response.json();
  assert.equal(index.length, listingArticles.length);
  assert.ok(index.every((item, i) => item.slug === listingArticles[i].slug && item.category === listingArticles[i].category));
  assert.ok(index.some(item => item.slug === currencyOfTrustArticle.slug));
  assert.ok(index.every(item => Object.keys(item).sort().join(",") === "category,searchText,slug,summary,title"));
});


test("QC: secondary homepage lists never repeat any primary card or each other", () => {
  const key = a => `${a.category}/${a.slug}`;
  const primary = new Set([...homeHero, ...homeSpotlight, ...homeLatest, ...Object.values(homeCategoryFeeds).flat()].map(key));
  const secondary = [...homeMoreRecent, ...homeMoreStories];
  assert.equal(homeMoreRecent.length, 5);
  assert.equal(homeMoreStories.length, 12);
  assert.equal(new Set(secondary.map(key)).size, secondary.length);
  assert.ok(secondary.every(a => !primary.has(key(a))));
  assert.ok(Object.entries(homeCategoryFeeds).every(([category, feed]) => feed.every(a => a.category === category)));
  for (const feed of [homeLatest, homeMoreRecent, homeMoreStories, ...Object.values(homeCategoryFeeds)]) {
    assert.equal(new Set(feed.map(key)).size, feed.length);
    assert.ok(feed.every((a,i) => !i || Date.parse(feed[i-1].publishedAt) >= Date.parse(a.publishedAt)));
  }
});

test("QC: special feature remains linked in author and search archives and sitemap once", async () => {
  const url = `${siteConfig.url}/business/${currencyOfTrustArticle.slug}`;
  assert.equal(listingArticles.filter(a => a.slug === currencyOfTrustArticle.slug).length, 1);
  assert.equal(sitemap().filter(e => e.url === url).length, 1);
  const authorPage = await readFile(path.join(root,"app/author/[slug]/page.jsx"),"utf8");
  assert.match(authorPage,/listingArticles as articles/);
  assert.equal(getCategoryDisplayArticles("business").length, getCategoryArticles("business").length + 1);
});

test("special articles render on the server and use narrow interactive components", async () => {
  for (const name of ["bancocaracasFounderArticle", "clientNewsarticle", "clientArticlePage"]) {
    const source = await readFile(path.join(root, "components", name + ".jsx"), "utf8");
    assert.doesNotMatch(source, /^\s*["']use client["']/);
    assert.doesNotMatch(source, /useState\(|useEffect\(|navigator\.clipboard/);
  }
  for (const name of ["ShareTools", "CurrencyArticleActions", "StickyArticleSidebar"]) {
    const source = await readFile(path.join(root, "components", name + ".jsx"), "utf8");
    assert.match(source, /^["']use client["']/);
  }
});

test("responsive image variants exist, are smaller and preserve original sources", async () => {
  const { stat } = await import("node:fs/promises");
  const manifest = JSON.parse(await readFile(path.join(root, "data/responsiveImages.json"), "utf8"));
  assert.ok(Object.keys(manifest).length > 100);
  let total = 0;
  for (const [src, record] of Object.entries(manifest)) {
    assert.ok(record.width > 0 && record.height > 0);
    const original = await stat(path.join(root, "public", src));
    for (const [width, url] of record.candidates) {
      const variant = await stat(path.join(root, "public", url));
      assert.ok(width < record.width && variant.size < original.size);
      total++;
    }
  }
  assert.ok(total > 100);
  const eslint = await readFile(path.join(root, "eslint.config.mjs"), "utf8");
  assert.doesNotMatch(eslint, /no-img-element.*off/);
});
