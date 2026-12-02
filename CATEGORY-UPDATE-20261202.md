# Category update — 2 December 2026 (historical)

**Superseded in part by `HOMEPAGE-IMAGE-FIX-20261202.md`: Economy and Markets are now empty and secondary category labels have been removed.**

## Navigation
Home → Business → Economy → Finance → Markets → Technology → Politics → U.S. → World → Investigation.

## Changes
- Removed 22 Health and Sports records and their article/category routes.
- Removed exclusive category/article images and unused sports illustrations. Shared images are preserved if referenced.
- Added Economy and Markets to the article data, navigation, category pages, homepage sections, search and single sitemap.
- Added secondary category labels to existing stories so their original primary URLs remain unchanged. No duplicate article routes or duplicate article records were created.
- Existing layout, CSS, fonts, colours, advertisements and card variants were retained.
- No Banking category and no news sitemap.

## Existing articles in the new collections

### Economy (6)
- `/finance/us-personal-income-consumer-spending-october-2026`
- `/finance/cooler-job-market-sends-a-warning-about-consumer-momentum`
- `/finance/wider-trade-deficit-complicates-the-economic-outlook`
- `/finance/us-agricultural-trade-deals-export-promises-fall-short`
- `/business/oil-surge-after-renewed-iran-strikes-revives-inflation-fears`
- `/business/black-friday-shoppers-stock-up-everyday-essentials-november-2026`

### Markets (7)
- `/business/global-markets-fall-ai-stock-selloff-us-tariff-fears-november-2026`
- `/finance/bond-yields-rise-and-put-new-pressure-on-borrowers`
- `/finance/wall-street-gains-as-technology-shares-offset-oil-anxiety`
- `/finance/ten-year-treasury-yield-spikes-as-officials-defend-the-market`
- `/finance/ai-rally-faces-a-harder-test-from-rates-and-valuations`
- `/finance/u-s-stocks-end-higher-after-a-volatile-session`
- `/finance/investors-reassess-the-dollar-after-conflicting-u-s-signals`

These are existing stories, not newly verified reporting. Existing editorial review flags were retained. Publish new stories under the new `economy` and `markets` arrays with matching `category` fields.

## Removed routes (404 after deployment, unless server configuration overrides the application)
- `/health`
- `/sports`
- `/sport`
- `/health/cdc-tracks-new-measles-outbreaks-across-the-united-states`
- `/health/federal-and-pennsylvania-officials-disagree-on-measles-death-counts`
- `/health/preventable-deaths-rise-among-latino-americans`
- `/health/u-s-plans-deep-cuts-to-global-health-support`
- `/health/experts-separate-healthy-aging-habits-from-biohacking-hype`
- `/health/vertical-integration-remakes-u-s-health-insurance`
- `/health/peptide-therapy-boom-outruns-the-evidence`
- `/health/medical-imaging-expansion-promises-faster-access-and-new-questions`
- `/health/hospitals-expand-partnerships-as-financial-pressure-builds`
- `/health/cdc-updates-seasonal-flu-vaccine-guidance`
- `/health/un-who-warn-hormone-disrupting-chemicals-everyday-products-health-risks`
- `/sports/carlos-alcaraz-returns-to-the-u-s-open-with-a-statement-win`
- `/sports/naomi-osaka-brings-confidence-and-cultural-style-back-to-new-york`
- `/sports/taylor-fritz-opens-the-u-s-open-with-american-hopes-rising`
- `/sports/alexander-zverev-survives-an-early-u-s-open-warning`
- `/sports/gael-monfils-begins-an-emotional-final-u-s-open-run`
- `/sports/team-usa-enters-the-fiba-women-s-world-cup-as-the-standard`
- `/sports/federal-judge-dismisses-challenge-over-california-school-sports`
- `/sports/sports-streaming-dispute-draws-washington-s-attention`
- `/sports/u-s-open-fashion-becomes-part-of-naomi-osaka-s-competitive-story`
- `/sports/women-s-basketball-world-cup-puts-american-depth-to-the-test`
- `/sports/cristiano-ronaldo-retires-from-portugal-national-team-2026`

## Removed assets
- `/images/illustrations/citizen-scientists-build-a-continental-air-quality-map.webp`
- `/images/illustrations/club-academies-rethink-training-after-a-wave-of-injuries.webp`
- `/images/illustrations/cristiano-ronaldo-retires-from-portugal-national-team-2026.webp`
- `/images/illustrations/faa-ground-stop-sports-travel-disruption.webp`
- `/images/illustrations/lab-team-finds-a-faster-route-to-recyclable-batteries.webp`
- `/images/illustrations/national-team-qualifies-after-a-dramatic-final-minute-goal.webp`
- `/images/illustrations/rookie-captain-leads-a-historic-tournament-comeback.webp`
- `/images/illustrations/scientists-map-how-urban-trees-cool-entire-neighborhoods.webp`
- `/images/illustrations/un-who-hormone-disrupting-chemicals-health.webp`
- `/images/illustrations/women-s-league-secures-landmark-broadcast-agreement.webp`
- `/og/health.png`
- `/og/sport.png`

## SEO follow-up
- Re-submit the existing `/sitemap.xml` after deployment and check retained article URLs.
- Removed URLs should return 404; do not redirect unrelated stories to the homepage. Existing indexed Health and Sports pages may lose rankings and traffic.
- Review existing articles flagged for source verification before relying on them. No ranking or authority improvement is guaranteed.

## Validation results
- 86 published regular articles remain (22 removed); one existing unpublished record retained.
- Economy lists 6 relevant existing stories; Markets lists 7.
- Single sitemap returns 125 unique URLs (including categories, static pages, author pages and special articles).
- 12/12 standalone Node tests passed; all 46 JavaScript/JSX/MJS files parsed successfully.
- Checked retained article URL sets against the previous ZIP; no retained article URL changed.
- No missing literal local image references were found in current code and data.
- A full Next.js production build and browser visual validation were not run because project dependencies are not installed in this environment. Run `npm ci` and `npm run build:vercel` before deployment.
