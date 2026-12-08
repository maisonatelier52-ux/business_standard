// Six public sections. Internal keys are kept from the original site so data
// and article IDs stay stable; the public label and the URL slug of the last
// section are "Public Records & Accountability" / /public-records-accountability.
const CATEGORY_LABELS = {
  business: "Companies & Business",
  economy: "Economy & Public Policy",
  finance: "Banking & Finance",
  markets: "Markets",
  technology: "Technology & AI",
  investigation: "Public Records & Accountability",
};

// Public URL slug per internal key. Keys not listed use the key itself.
const CATEGORY_URL_SLUGS = {
  investigation: "public-records-accountability",
};

// Former sections folded into Economy & Public Policy. Old URLs redirect.
export const LEGACY_CATEGORY_REDIRECTS = {
  politics: "economy",
  us: "economy",
  "u.s": "economy",
  world: "economy",
  investigation: "public-records-accountability",
};

export function categoryLabel(value) {
  return CATEGORY_LABELS[value] || value.charAt(0).toUpperCase() + value.slice(1);
}

export function categoryUrlSlug(category) {
  return CATEGORY_URL_SLUGS[category] || category;
}

export function categoryFromUrlSlug(slug) {
  const entry = Object.entries(CATEGORY_URL_SLUGS).find(([, value]) => value === slug);
  return entry ? entry[0] : slug;
}

// Maps a nav label to its internal category key.
export function categoryKeyFromLabel(label) {
  const entry = Object.entries(CATEGORY_LABELS).find(([, value]) => value === label);
  return entry ? entry[0] : label.toLowerCase();
}

// Maps a nav label straight to its public URL path, e.g. "/markets".
export function categoryPathFromLabel(label) {
  return `/${categoryUrlSlug(categoryKeyFromLabel(label))}`;
}
