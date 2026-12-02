# Article removal update — 2 December 2026

Historical update: superseded in part by `ARTICLE-RESTORATION-20261202.md`, which restores five of these eight articles.

Based on `business_standard_final_fixed_20261202.zip`.

Removed the following eight article records from `public/data/articles.json`:

- `business/fednow-intermediary-banks-final-rule-december-2026`
- `finance/us-personal-income-consumer-spending-october-2026`
- `finance/fed-bank-supervision-stress-testing-bowman-december-2026`
- `business/canadian-boycott-us-goods-pressures-familiar-brands`
- `technology/nvidia-jensen-huang-affair-alleged-chinese-spy-washington-fallout`
- `business/data-center-backlash-creates-a-new-risk-for-big-tech-expansion`
- `finance/cooler-job-market-sends-a-warning-about-consumer-momentum`
- `finance/wider-trade-deficit-complicates-the-economic-outlook`

The remaining article records, original images (including assets from removed articles for possible reuse), category order, styling, and special banking story positions are unchanged. Economy and Markets remain empty. Health and Sports remain removed. No replacement articles were generated.

`app/sitemap.js` matches the user's supplied implementation, including alias imports, change frequencies, priorities and date expressions. The standard sitemap contains 117 unique URLs. No news sitemap was added. `next.config.mjs` no longer redirects the older Canadian boycott URL to a deleted article. Removed article routes are no longer generated; after deployment they should return 404 until republished. For the remaining pages, no URLs have changed. The previous archive preserves the removed article data.

Validation: 14/14 standalone tests passed using Node.js 22.16.0; the test harness resolves the requested `@/` imports using Node's `registerHooks` (Node 22.15+). There are 78 published regular articles, one retained unpublished record, 15 pillar articles and one separate Currency of Trust article. Full production build and browser testing were not performed because the project dependencies are not installed in the working environment. Run `npm ci` and `npm run build:vercel` locally before deployment.

Note: As requested, the sitemap uses `new Date()` for the home, about, category and author pages. Accurate content-modification dates are preferable where available; generated timestamps should not be relied upon to improve rankings.
