export function getPage(value, totalPages) {
  const parsed = typeof value === "string" && /^[1-9]\d*$/.test(value) ? Number(value) : 1;
  return Math.min(Number.isSafeInteger(parsed) ? parsed : 1, Math.max(1, totalPages));
}
export function pageUrl(base, page) { return page > 1 ? `${base}?page=${page}` : base; }
