# Article restoration — 2 December 2026

Based on `business_standard_article_removal_20261202.zip`. This update supersedes the removal of five articles in the preceding update.

Restored the following article records verbatim from `business_standard_final_fixed_20261202.zip`, with their previous metadata, article content, publication dates, image assignments, and URL slugs:

- `technology/nvidia-jensen-huang-affair-alleged-chinese-spy-washington-fallout`
- `business/canadian-boycott-us-goods-pressures-familiar-brands`
- `business/data-center-backlash-creates-a-new-risk-for-big-tech-expansion`
- `finance/cooler-job-market-sends-a-warning-about-consumer-momentum`
- `finance/wider-trade-deficit-complicates-the-economic-outlook`

The following three articles remain removed:

- `business/fednow-intermediary-banks-final-rule-december-2026`
- `finance/us-personal-income-consumer-spending-october-2026`
- `finance/fed-bank-supervision-stress-testing-bowman-december-2026`

The previously configured permanent redirect from `/business/canadian-boycott-of-u-s-goods-pressures-familiar-brands` to the restored Canadian boycott article is reinstated. The user-supplied `app/sitemap.js` is unchanged. Its dynamic article list now includes the five restored URLs. There are 83 published regular articles, one retained unpublished record, 15 pillar articles, one separate Currency of Trust article, and 122 unique sitemap entries. Economy and Markets remain empty. Health and Sports remain removed. All other article data, image assets, page designs, layouts and featured article selection code are unchanged.

Validation: all 14 standalone regression tests passed on Node.js 22.16.0. The restored image assets are byte-identical to those in the preceding project. No source claims were independently reverified. Full production build and browser testing were not performed. Run `npm ci` and `npm run build:vercel` locally before deploying.
