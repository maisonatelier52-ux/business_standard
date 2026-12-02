# BusinessStandard.org — SEO update (2026-12-02)

## Implemented
- One regular `/sitemap.xml` only. The sitemap returns 147 unique canonical URLs, omits the draft and redirected URL, uses stored article modification dates, and does not invent modification dates for static pages. `robots.txt` references only this sitemap and leaves Next.js rendering assets crawlable.
- Consolidated the two records sharing the Canadian boycott slug, retained the November 19 publication date and updated the surviving article. The earlier September URL has a permanent redirect to the surviving route. Fixed three additional duplicate internal IDs without changing their public slugs.
- Removed incorrect publication branding and fixed 26 truncated titles (29 metadata title corrections in the initial cleanup). Article titles and descriptions were further improved for the priority articles.
- Category and author pagination now uses crawlable URLs and page-specific canonical metadata. Invalid and out-of-range page values normalize to a valid page.
- Homepage title, H1, description and actual article counts reflect the current editorial focus. Latest articles take the lead; Banco Caracas and Currency of Trust remain linked in a dedicated banking-history section. The same special content remains accessible in Business. Existing categories and article designs were retained.
- Related regular articles are prioritized by topic overlap within the same category. Article schema distinguishes news from explainers. Empty quotation blocks no longer render.
- The old template article generator has been replaced with a reviewed single-article JSON importer that checks routes, IDs, dates, authors, content, source URL format and publication approval. It does not overwrite the article library with templated content.
- Rewrote four priority articles: Canadian consumer boycott, U.S. data center expansion, July 2026 jobs, and the 2026 U.S. trade balance. Improved the Banco Caracas keyword mapping while preserving its supplied feature text. Revised the Nvidia investigation article to attribute disputed allegations; updated the Ronaldo article's metadata and sources against FIFA and AP reporting.
- Added three source-based articles dated December 2: FedNow intermediary bank rule, October personal income and spending, and bank supervision/stress testing. All are original editorial summaries of dated primary releases, with new conceptual illustrations.
- The pre-existing article marked `isPublished: false` now correctly stays unpublished. Its source record is retained. Do not change the flag until it passes editorial review.

## Important editorial and deployment limitations
- 87 published regular articles remain marked as requiring editorial review, including legacy generic articles whose references are search indexes or publisher landing pages, plus articles lacking a review note. Their URLs and original bodies remain available. Discovery links are explicitly labeled and are excluded from structured-data citations for those records. They have NOT been independently verified or rewritten. Complete article-by-article fact-checking, direct sourcing and revision before promoting these pages; consider unpublishing unsupported claims after editorial review. The importer validates form, not factual accuracy. Verify the new material before deploying it.
- Two GSC 404s from the screenshots have no verified equivalent in the supplied project. They remain legitimate 404 responses rather than being redirected to unrelated pages. Restore the original content only if it is accurate and intended for publication; otherwise leave 404/410 and remove obsolete links.
- Ownership, genuine contributor credentials, backlink quality, hosting reputation and GSC data require publisher/account access and have not been independently audited. No affiliation or individual author credentials have been invented. No backlinks have been created, and no deployment, sitemap submission or indexing request has been performed.
- No news sitemap is included, as requested. The existing site uses Next.js 16.2.11 and its original dependency lockfile; no framework upgrade or dependency changes were made.
- The original standalone Windows Node installer is excluded from the delivery because it is not application source and the package specifies Node 22.x.

## Validation and deployment
Standalone tests: 10/10 passed (`node --test tests/project.test.mjs`). JavaScript/JSX parsing: 42 files parsed with no syntax errors. A production build could not be executed in the delivery environment: `npm ci --offline` failed because packages were not cached and registry access was unavailable. Run a full build on your development machine before deployment.

```bash
npm ci
npm run lint
node --test tests/project.test.mjs
npm run build:vercel
```

For the existing Cloudflare/Vinext configuration use `npm run build` instead of `npm run build:vercel` where applicable. Check the deployed redirect and query-string pagination on the actual hosting platform.

After deploying:
1. Open `https://www.businessstandard.org/robots.txt` and `/sitemap.xml`. Ensure the sitemap contains only canonical URLs and returns HTTP 200.
2. Check the old Canadian boycott URL permanently redirects to the consolidated page. Check `/business?page=2` and an author `?page=2` URL have matching canonicals and unique page content.
3. Check GSC Pages → All submitted pages, and the actual new article URLs with URL Inspection → Test live URL. Submit only `/sitemap.xml` if necessary. Request indexing once for newly published or materially revised articles, not Next.js assets.
4. Review GSC Performance with each article's exact page and relevant query filters, comparing comparable date windows. Audit backlinks and earn legitimate editorial citations. Never buy backlinks or rely on ranking guarantees.


## Subsequent category update
See `CATEGORY-UPDATE-20261202.md` for the category changes, new counts and deleted files. The earlier counts in this report describe the preceding project version.
