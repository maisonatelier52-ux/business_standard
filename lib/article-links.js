export function splitLinkedText(text, links = [], validPaths = new Set()) {
  let parts = [{ text }];
  for (const link of links) {
    if (!link || typeof link.text !== "string" || !link.text || !validPaths.has(link.href)) continue;
    const index = parts.findIndex(part => !part.href && part.text.includes(link.text));
    if (index < 0) continue;
    const part = parts[index];
    const position = part.text.indexOf(link.text);
    parts.splice(index, 1, { text: part.text.slice(0, position) }, { text: link.text, href: link.href }, { text: part.text.slice(position + link.text.length) });
  }
  return parts.filter(part => part.text);
}
