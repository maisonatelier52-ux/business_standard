// Editorial taxonomy overlay: category reassignments, geographic tags and held
// articles. Plain ESM with no imports so both the app (data/news.js) and
// next.config.mjs can read it. Internal category keys are unchanged:
// business, economy, finance, markets, technology, investigation.
// The public label for `investigation` is "Public Records & Accountability".

// Articles whose primary category is changed. Format: slug -> new category key.
// Old URLs get permanent redirects automatically (see next.config.mjs).
export const CATEGORY_MOVES = {
  // Economy & Public Policy
  "oil-surge-after-renewed-iran-strikes-revives-inflation-fears": "economy",
  "cooler-job-market-sends-a-warning-about-consumer-momentum": "economy",
  "wider-trade-deficit-complicates-the-economic-outlook": "economy",
  "us-agricultural-trade-deals-export-promises-fall-short": "economy",
  // Banking & Finance
  "u-s-bank-expands-business-banking-across-the-sun-belt": "finance",
  "chevron-plans-to-expand-venezuela-operations-under-new-deal": "business",
  // Markets
  "global-markets-fall-ai-stock-selloff-us-tariff-fears-november-2026": "markets",
  "wall-street-gains-as-technology-shares-offset-oil-anxiety": "markets",
  "ten-year-treasury-yield-spikes-as-officials-defend-the-market": "markets",
  "ai-rally-faces-a-harder-test-from-rates-and-valuations": "markets",
  "u-s-stocks-end-higher-after-a-volatile-session": "markets",
  "investors-reassess-the-dollar-after-conflicting-u-s-signals": "markets",
  // Technology & AI
  "google-17-billion-georgia-data-center-campus-ai-investment-jobs": "technology",
  // Public Records & Accountability
  "us-labor-department-h-1b-perm-visa-fraud-audit-inspector-general": "investigation",
};

// Geographic tag. Everything is "U.S." unless listed here as "World".
export const WORLD_SLUGS = [
  "oil-surge-after-renewed-iran-strikes-revives-inflation-fears",
  "venezuela-oil-deal-leaves-analysts-divided-over-commercial-value",
  "chevron-plans-to-expand-venezuela-operations-under-new-deal",
  "global-markets-fall-ai-stock-selloff-us-tariff-fears-november-2026",
  "lg-energy-solution-cyberattack-halts-global-battery-production",
  "war-risk-raises-the-global-price-of-money",
  "iran-conflict-sends-new-shock-through-the-global-economy",
  "venezuela-oil-agreement-opens-a-new-chapter-in-u-s-energy-policy",
  "iran-hosts-regional-economic-summit-to-strengthen-trade-amid-us-sanctions-and-naval-blockade",
  "us-south-africa-g20-summit-2026-florida-exclusion-ramaphosa-barred",
  "u-s-and-europe-split-over-the-next-phase-of-ai-regulation",
  "meta-faces-potential-eu-fine-over-failure-to-protect-facebook-and-instagram-users-from-scam-advertisements",
  "cognizant-tyro-agentic-ai-partnership-merchant-data-platform-australia",
  "us-crude-oil-prices-extend-gains-amid-middle-east-supply-disruption-fears",
];

// Articles taken out of the published site (not listed, not in any sitemap,
// route returns 404) because they are general political, disaster or
// international news with no business or economic angle. To keep one, either
// delete its line here or rework it and add it to CATEGORY_MOVES.
export const HELD_ARTICLES = {
  "us-grants-visas-iranian-president-foreign-minister-un-assembly": "General diplomacy; no business or economic angle.",
  "judge-blocks-new-attempt-to-narrow-birthright-citizenship": "General politics/courts; duplicate of two other birthright items.",
  "federal-judge-temporarily-blocks-new-birthright-citizenship-limits": "General politics/courts; duplicate of two other birthright items.",
  "birthright-citizenship-litigation-tests-the-limits-of-executive-power": "General politics/courts; duplicate of two other birthright items.",
  "postal-whistleblower-says-officials-defied-mail-voting-orders": "Election politics; duplicate of two other postal-whistleblower items.",
  "postal-service-whistleblower-questions-ballot-screening-work": "Election politics; duplicate of two other postal-whistleblower items.",
  "justice-department-seeks-supreme-court-action-on-mail-ballots": "Election politics; no business or economic angle.",
  "supreme-court-clears-big-bend-border-wall-construction-texas": "General politics; no business or economic angle.",
  "us-iran-war-tehran-signals-fresh-push-diplomacy-us-blockade-tensions": "War/diplomacy; no business or economic angle.",
  "chuck-schumer-retirement-2028-senate-democrats-agenda-majority-leader": "Partisan politics; no business or economic angle.",
  "hurricane-isaias-gulf-coast-alabama-emergency-october-2026": "Disaster news; no business or economic angle.",
  "amazon-cargo-plane-miami-crash-ntsb-investigation-update": "Accident coverage; no business or economic angle.",
  "southern-california-earthquake-more-than-100-aftershocks-hit-los-angeles": "Disaster news; no business or economic angle.",
  "supreme-court-weighs-state-assault-weapons-bans-in-major-second-amendment-challenges": "General politics/courts; no business or economic angle.",
  "federal-judge-orders-release-of-princeton-phd-student-detained-by-ice-at-reagan-national-airport": "Immigration news; no business or economic angle.",
  "arkansas-december-2026-ef3-tornado-siloam-springs-state-of-emergency": "Disaster news; no business or economic angle.",
  "u-s-and-iran-trade-strikes-as-regional-risks-rise-again": "War coverage; overlaps the retained Iran economic-impact story.",
  "six-months-of-the-iran-war-reshape-u-s-strategy-and-the-region": "War coverage; overlaps the retained Iran economic-impact story.",
  "u-s-and-allies-reassess-security-after-new-gulf-attacks": "War coverage; overlaps the retained Iran economic-impact story.",
  "melenchon-presidential-bid-france-le-pen-runoff-2027": "Foreign electoral politics; no business or economic angle.",
  "trump-clears-syria-for-us-military-assistance-as-washington-moves-to-normalize-relations": "Foreign/military policy; no business or economic angle.",
  "google-maps-applies-lake-america-name-for-u-s-users": "Naming dispute; no business or economic angle.",
  "fact-check-finds-education-attack-relied-on-a-questionable-ranking": "Campaign politics; no business or economic angle.",
};
