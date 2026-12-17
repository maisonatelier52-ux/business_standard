import { readFileSync } from "node:fs";
import { categoryUrlSlug } from "./lib/categories.js";
import { CATEGORY_MOVES, HELD_ARTICLES } from "./lib/taxonomy.mjs";

// Former sections (Politics, U.S., World) were merged into Economy & Public
// Policy, and Investigations became Public Records & Accountability. Every
// moved article keeps a permanent redirect from each URL it previously had.
// Articles held for editorial rework (lib/taxonomy.mjs) get no redirect and
// return 404 rather than redirecting to an unrelated page.
const articles = JSON.parse(readFileSync(new URL("./public/data/articles.json", import.meta.url), "utf8"));
const legacySlug = { politics: "politics", "u.s": "us", world: "world", investigation: "investigation" };

const redirectsBySource = new Map();
function addRedirect(source, destination) {
  if (source !== destination && !redirectsBySource.has(source)) {
    redirectsBySource.set(source, { source, destination, permanent: true });
  }
}

for (const [originalCategory, items] of Object.entries(articles)) {
  for (const article of items) {
    if (HELD_ARTICLES[article.slug] || article.isPublished === false || article.isPublished === "false") continue;
    const finalCategory = CATEGORY_MOVES[article.slug] || originalCategory;
    const destination = `/${categoryUrlSlug(finalCategory)}/${article.slug}`;
    // URL under the category the article sits in inside articles.json.
    addRedirect(`/${originalCategory}/${article.slug}`, destination);
    // URL under the section the article used to belong to before the 2026 merge.
    if (article.legacyCategory) addRedirect(`/${legacySlug[article.legacyCategory]}/${article.slug}`, destination);
    // The old /investigation/... URL for anything now in Public Records & Accountability.
    if (finalCategory === "investigation") addRedirect(`/investigation/${article.slug}`, destination);
  }
}

// ---- Security headers -------------------------------------------------------
// The CSP ships as Content-Security-Policy-Report-Only first. Check the browser
// console / Search Console / PageSpeed after deploying; when nothing legitimate is
// reported, set CSP_ENFORCE=true in the hosting environment to enforce it.
// 'unsafe-inline' is needed for Next.js hydration scripts and the JSON-LD blocks;
// move to nonces later if a stricter policy is wanted.
const isDev = process.env.NODE_ENV !== "production";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https:",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https:",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");
const cspHeaderName = process.env.CSP_ENFORCE === "true" ? "Content-Security-Policy" : "Content-Security-Policy-Report-Only";

const securityHeaders = [
  { key: cspHeaderName, value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=(), browsing-topics=()" },
  // Same value Vercel already serves by default (two years); no `preload` flag is added.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig = {
  images: { unoptimized: false },
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/business/canadian-boycott-of-u-s-goods-pressures-familiar-brands", destination: "/business/canadian-boycott-us-goods-pressures-familiar-brands", permanent: true },
      { source: "/politics", destination: "/economy", permanent: true },
      { source: "/us", destination: "/economy", permanent: true },
      { source: "/world", destination: "/economy", permanent: true },
      { source: "/investigation", destination: "/public-records-accountability", permanent: true },
      ...redirectsBySource.values(),
    ];
  },
};
export default nextConfig;
