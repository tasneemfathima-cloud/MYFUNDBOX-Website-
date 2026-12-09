/**
 * Converts blog images in public/blog/<slug>/ to WebP and rewrites the references in
 * content/blog/**\/*.md. Run after scripts/import-blog-csv.ts (it is safe to run again:
 * files that are already .webp are skipped).
 *
 *   npx tsx scripts/optimize-blog-images.ts
 *
 * Widths: cover and inline images at most 1600 px, thumbnails at most 800 px. GIF and SVG are left
 * alone (animation / vector).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMG_DIR = path.join(ROOT, 'public', 'blog');
const CONTENT_DIR = path.join(ROOT, 'content', 'blog');

const renamed = new Map<string, string>(); // "/blog/slug/a.png" → "/blog/slug/a.webp"
let before = 0;
let after = 0;

for (const slug of fs.readdirSync(IMG_DIR)) {
  const dir = path.join(IMG_DIR, slug);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const name of fs.readdirSync(dir)) {
    if (!/\.(png|jpe?g)$/i.test(name)) continue;
    const src = path.join(dir, name);
    const outName = name.replace(/\.(png|jpe?g)$/i, '.webp');
    const out = path.join(dir, outName);
    const maxWidth = name.startsWith('thumbnail') ? 800 : 1600;
    before += fs.statSync(src).size;
    await sharp(src).rotate().resize({ width: maxWidth, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
    after += fs.statSync(out).size;
    fs.unlinkSync(src);
    renamed.set(`/blog/${slug}/${name}`, `/blog/${slug}/${outName}`);
  }
}

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : []));
}
for (const file of walk(CONTENT_DIR)) {
  let md = fs.readFileSync(file, 'utf8');
  let changed = false;
  for (const [from, to] of renamed) {
    if (md.includes(from)) {
      md = md.split(from).join(to);
      changed = true;
    }
  }
  if (changed) fs.writeFileSync(file, md);
}

const mb = (n: number) => (n / 1024 / 1024).toFixed(1);
console.log(`Converted ${renamed.size} images: ${mb(before)} MB → ${mb(after)} MB.`);
