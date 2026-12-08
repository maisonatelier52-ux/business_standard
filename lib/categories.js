// Six public sections. Internal keys (and URL slugs) are kept from the original
// site so existing links keep working; only the visible labels changed.
const CATEGORY_LABELS = {
  business: "Companies & Business",
  economy: "Economy & Public Policy",
  finance: "Banking & Finance",
  markets: "Markets",
  technology: "Technology & AI",
  investigation: "Investigations",
};

// Former sections folded into Economy & Public Policy. Old URLs redirect.
export const LEGACY_CATEGORY_REDIRECTS = {
  politics: "economy",
  us: "economy",
  "u.s": "economy",
  world: "economy",
};

export function categoryLabel(value) {
  return CATEGORY_LABELS[value] || value.charAt(0).toUpperCase() + value.slice(1);
}

export function categoryUrlSlug(category) {
  return category;
}

export function categoryFromUrlSlug(slug) {
  return slug;
}

// Maps a nav label to its URL key.
export function categoryKeyFromLabel(label) {
  const entry = Object.entries(CATEGORY_LABELS).find(([, value]) => value === label);
  return entry ? entry[0] : label.toLowerCase();
}
