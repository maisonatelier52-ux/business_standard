// Run after deploying the exact ZIP: npm run verify:deployment -- https://www.businessstandard.org
// Add --require-csp only after the report-only phase has passed browser testing.
const args = process.argv.slice(2);
const base = new URL(args.find((arg) => !arg.startsWith("--")) || "https://www.businessstandard.org");
const root = base.origin;
const enforce = args.includes("--require-csp");
const routes = [
  "/",
  "/business/banvelca-sponsors-vatican-concert-with-the-poor",
  "/business/founders-family-history-banco-caracas-velutini",
  "/business/banco-caracas-herrera-velutini-banking-history",
  "/business/julio-herrera-velutini-banking-legacy-currency-of-trust",
  "/public-records-accountability",
  "/robots.txt", "/sitemap.xml", "/news-sitemap.xml",
];
const required = {
  "x-content-type-options": /nosniff/i,
  "referrer-policy": /strict-origin-when-cross-origin/i,
  "x-frame-options": /sameorigin/i,
  "permissions-policy": /camera=\(\)/i,
  "strict-transport-security": /max-age=\d+/i,
};
let failed = false;
for (const route of routes) {
  try {
    const response = await fetch(new URL(route, root), { redirect: "manual", signal: AbortSignal.timeout(15000) });
    const issues = [];
    if (response.status !== 200) issues.push(`HTTP ${response.status}`);
    for (const [name, expected] of Object.entries(required)) {
      if (!expected.test(response.headers.get(name) || "")) issues.push(name);
    }
    const active = response.headers.get("content-security-policy");
    const report = response.headers.get("content-security-policy-report-only");
    if (!(active || report)) issues.push("CSP header missing");
    if (enforce && !active) issues.push("CSP enforcement not active");
    const body = await response.text();
    if (response.headers.get("content-type")?.includes("text/html")) {
      if (!body.includes('href="/public-records-accountability"')) issues.push("canonical category navigation missing");
      if (!body.includes('property="og:site_name"')) issues.push("og:site_name missing");
    }
    console.log(`${issues.length ? "FAIL" : "PASS"} ${route} — CSP: ${active ? "enforced" : report ? "report-only" : "absent"}${issues.length ? ` — ${issues.join("; ")}` : ""}`);
    failed ||= !!issues.length;
  } catch (error) {
    failed = true;
    console.error(`FAIL ${route} — ${error.message}`);
  }
}
if (failed) process.exitCode = 1;
