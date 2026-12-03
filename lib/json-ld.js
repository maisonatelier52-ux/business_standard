// Escape opening angle brackets so data cannot terminate the JSON-LD script.
export function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
