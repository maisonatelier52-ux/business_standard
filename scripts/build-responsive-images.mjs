// Generate portable static WebP candidates alongside the untouched originals.
// Run after adding or replacing an image. The component falls back to the
// original URL if an image is not listed in the manifest.
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const publicRoot = path.resolve("public");
const imageRoot = path.join(publicRoot, "images");
const output = path.join(imageRoot, "responsive");
const widths = [160, 320, 640, 960, 1280];
const manifest = {};
await mkdir(output, { recursive: true });

async function files(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const absolute = path.join(dir, entry.name);
    if (absolute === output) continue;
    if (entry.isDirectory()) result.push(...await files(absolute));
    else if (/\.(webp|png|jpe?g)$/i.test(entry.name)) result.push(absolute);
  }
  return result;
}

const inputs = (await files(imageRoot)).sort();
for (const absolute of inputs) {
  const original = await readFile(absolute);
  const metadata = await sharp(original).metadata();
  if (!metadata.width || !metadata.height || (metadata.pages || 1) > 1) continue;
  const url = "/" + path.relative(publicRoot, absolute).split(path.sep).join("/");
  const id = createHash("sha256").update(url).update(original).digest("hex").slice(0, 18);
  const candidates = [];
  for (const width of widths) {
    if (width >= metadata.width * 0.95) continue;
    const relativeName = `${id}-${width}.webp`;
    const buffer = await sharp(original)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 81, effort: 3 })
      .toBuffer();
    // Never advertise a smaller-width candidate that is larger than the original.
    if (buffer.length >= original.length * 0.92) continue;
    await writeFile(path.join(output, relativeName), buffer);
    candidates.push([width, `/images/responsive/${relativeName}`]);
  }
  manifest[url] = { width: metadata.width, height: metadata.height, candidates };
}
const keep = new Set(Object.values(manifest).flatMap((record) => record.candidates.map(([, url]) => path.basename(url))));
for (const entry of await readdir(output, { withFileTypes: true })) {
  if (entry.isFile() && /^[a-f0-9]{18}-\d+\.webp$/.test(entry.name) && !keep.has(entry.name)) await rm(path.join(output, entry.name));
}
await writeFile("data/responsiveImages.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(`Generated ${keep.size} variants for ${Object.keys(manifest).length} original images.`);
