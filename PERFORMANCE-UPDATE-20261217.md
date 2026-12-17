# Performance and deployment verification — 17 December 2026

## Changes

- Converted the three previously fully client-rendered special article templates into server components. Only share/copy controls, the currency feature's action bar, and the sticky sidebar effect remain interactive client components. The sidebar's editorial content is server-rendered and passed as children.
- Preserved all original public assets, article data, headline text, dates, indexing flags, author records, URL routes, header/footer design, and structured data. The originals remain byte-for-byte identical.
- Added portable responsive static WebP image variants and a manifest. Native srcset/sizes select an appropriate image without hydrating the image component or requiring a runtime optimization service. The original is the fallback and highest-resolution candidate. Added intrinsic dimensions, maintained CSS cropping, prioritized hero images, and lazy-loaded other images. The responsive advertisement art directs one image per viewport.
- Restored the global Next image lint rule; the native image helper has a narrowly scoped exception because it provides its own static responsive delivery.
- Corrected copy controls to report clipboard failure rather than incorrectly showing success.
- Kept the CSP report-only default and existing security header rules. Do not enable CSP enforcement in production until the deployed site has been verified. Existing inline script/style allowances remain; this is not a strict nonce-based CSP.

## Verified locally

- Next production build (Vercel): passed.
- Vinext build: passed.
- ESLint: zero errors and warnings.
- Node project tests: 22 passed.
- Main sitemap: 136 canonical URLs, 136 HTTP 200, no duplicate titles or noindexed URLs in sitemap. Robots and news sitemap also responded successfully.
- Structured data for all 118 article pages generated valid date order, citation lists and breadcrumbs. All 118 had og:site_name. Six noindex articles remained excluded from sitemap.
- Chromium 158: tested ten representative pages at 390×844, 768×1024 and 1280×800 (30 successful combinations). Home, categories, author, regular article, pillar, and four special articles. No page errors, failed local requests, horizontal document overflow, or broken loaded images detected. Search, navigation, copy link (verified actual clipboard contents), and Save toggle worked. CSP enforced in this local browser run with no blocking console errors.
- Deployment header verification script passed all nine sampled routes in local production with enforcement enabled.

## Measured performance (local comparison, previous ZIP vs this ZIP)

At 390×844 with browser cache disabled, initial homepage image resource encoded body sizes fell from 1,417,478 bytes to 381,920 bytes (73.1% smaller); this is one local initial-load sample, not a PageSpeed or field measurement. Total generated JS files fell from 722,502 to 679,796 bytes (5.9%). Uncompressed homepage HTML increased from 331,928 to 366,605 bytes because responsive candidate URLs and dimensions add markup. Special article HTML also increased when moving static content into the server-rendered payload, although the article templates no longer hydrate on the client. Actual LCP, INP and CLS require live field/lab verification. The ZIP is larger because it retains originals plus 651 generated responsive candidates for 171 originals.

## Install and run

Use the project's specified Node 22 environment.

1. Unzip the full project and run `npm ci`.
2. Run `npm run lint`, `node --test tests/project.test.mjs`, and `npm run build:vercel`.
3. To preview the Next production build, run `npm run start:vercel`. For the alternative Vinext build, use the existing scripts.
4. When adding or replacing source images, run `npm run images:generate` before committing/deploying if responsive variants are desired. Without a manifest entry an image still loads its original URL. Regenerating removes stale generated variants, not original assets.

## After deployment (not yet completed)

This ZIP is not deployed automatically. Deploy the exact updated project, then run:

```powershell
npm run verify:deployment -- https://www.businessstandard.org
```

Review the browser console and mobile/desktop views on the deployed URL, including search, article sharing, newsletter integration if configured, navigations, image requests, and client links. Test Safari/Firefox and real mobile devices as appropriate: local tests used Chromium only. Keep report-only CSP until legitimate resource usage has been checked.

Once satisfied, set `CSP_ENFORCE=true` in your Vercel project environment and redeploy. Then run:

```powershell
npm run verify:deployment -- https://www.businessstandard.org --require-csp
```

If resources are blocked, revert to report-only and adjust the policy to the specific legitimate resources; do not simply allow every source. This script checks actual response headers and a few metadata/navigation markers, not browser security compatibility or third-party service behavior. Confirm the deployed build again in a browser. PageSpeed Insights and Search Console are separate live checks; neither was run on the updated project.

Deferred ownership, individual author disclosures, client-content policy and external social account verification were not changed.
