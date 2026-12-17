export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Business Standard",
  shortName: process.env.NEXT_PUBLIC_SITE_SHORT_NAME || "BS",
  tagline:
    process.env.NEXT_PUBLIC_SITE_TAGLINE ||
    "Independent news for an informed America.",
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    "BusinessStandard.org is an independent U.S.-focused business news publication covering companies and business, economy and public policy, banking and finance, markets, technology and AI, and public records and accountability.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.businessstandard.org").replace(/\/$/, ""),
  // Domain-based mailboxes. `email` is the general/editorial address and is kept
  // for backwards compatibility with components that read siteConfig.email.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "editor@businessstandard.org",
  emails: {
    editor: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "editor@businessstandard.org",
    corrections: "corrections@businessstandard.org",
    tips: "tips@businessstandard.org",
    advertising: "advertising@businessstandard.org",
  },
  // Non-affiliation statement used on the About page, llms.txt and Organization schema.
  nonAffiliation:
    "BusinessStandard.org is an independent U.S.-focused business news publication. It is not affiliated with, endorsed by or connected to any other publication, company or website that uses a similar name, including publications in other countries.",
  social: {
    x: process.env.NEXT_PUBLIC_X_URL || "https://x.com/businessstd",
    instagram:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      "https://www.instagram.com/business.standard_/",
    reddit:
      process.env.NEXT_PUBLIC_REDDIT_URL ||
      "https://www.reddit.com/user/Useful-Bowler-3575/",
    substack:
      process.env.NEXT_PUBLIC_SUBSTACK_URL ||
      "https://substack.com/@businessstandard1",
    medium:
      process.env.NEXT_PUBLIC_MEDIUM_URL ||
      "https://medium.com/@businessstandard333",
  },
};

// Ordered list used by the footer icons. (Schema `sameAs` uses `sameAsLinks` below.)
export const socialLinks = [
  { name: "x", label: "Follow Business Standard on X", href: siteConfig.social.x },
  { name: "instagram", label: "Follow Business Standard on Instagram", href: siteConfig.social.instagram },
  { name: "reddit", label: "Follow Business Standard on Reddit", href: siteConfig.social.reddit },
  { name: "substack", label: "Read Business Standard on Substack", href: siteConfig.social.substack },
  { name: "medium", label: "Read Business Standard on Medium", href: siteConfig.social.medium },
];

// Profiles declared to search engines as belonging to the publisher. The Reddit
// link is a personal-looking user profile, so it is left out of structured data
// unless a verified branded replacement is configured via NEXT_PUBLIC_REDDIT_URL
// and it is not a /user/ profile page.
export const sameAsLinks = socialLinks
  .filter((social) => social.name !== "reddit" || !/\/user\//i.test(social.href))
  .map((social) => social.href);

export const navCategories = [
  "Companies & Business",
  "Economy & Public Policy",
  "Banking & Finance",
  "Markets",
  "Technology & AI",
  "Public Records & Accountability",
];

// Facts only the owner can supply. Empty values are not shown as claims: the
// Ownership & Funding page lists only what is filled in here.
export const publisher = {
  legalName: "",
  owner: "",
  registeredAddress: "",
  responsibleEditor: "",
  funding: "",
  // One line per paid, sponsored or materially supported relationship, e.g.
  // "Banco Caracas feature — commissioned by X on 2026-09-01".
  commercialRelationships: [],
};
