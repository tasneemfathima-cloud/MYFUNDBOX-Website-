/**
 * Compiles the Markdown blog in content/blog/<locale>/*.md.
 *
 *   npx tsx scripts/build-blog.ts        (part of `npm run build`, `build:static` and `dev`)
 *
 * Writes
 *   src/data/blogPosts.generated.ts       post metadata for the app (no bodies, it ships to the browser)
 *   public/blog/<slug>/body.<locale>.json the post body as HTML (Markdown → HTML with marked)
 *
 * Fails (exit 1) when a post references an image that is not in public/, links to a /post/ slug
 * that does not exist, names an unknown author, or lacks a title or date.
 *
 * Front matter: one `key: <JSON value>` per line between `---` lines (valid YAML), as written by
 * scripts/import-blog-csv.ts. Keys: title, slug, locale, description, date, updated, category,
 * author, image, thumbnail, imageAlt.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { marked } from 'marked';
import sharp from 'sharp';
import { BLOG_AUTHORS } from '../src/data/blogAuthors';
import type { BlogImage, BlogPost } from '../src/data/blogPosts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'content', 'blog');
const PUBLIC = path.join(ROOT, 'public');
const OUT = path.join(ROOT, 'src', 'data', 'blogPosts.generated.ts');
const LOCALES = ['en', 'de'] as const;

const errors: string[] = [];

function parse(file: string): { meta: Record<string, string | null>; body: string } {
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: no front matter`);
  const meta: Record<string, string | null> = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (!kv) continue;
    const v = kv[2].trim();
    meta[kv[1]] = v === 'null' || v === '' ? null : v.startsWith('"') ? (JSON.parse(v) as string) : v;
  }
  return { meta, body: m[2] };
}

const dimCache = new Map<string, BlogImage | null>();
async function image(src: string | null, where: string): Promise<BlogImage | null> {
  if (!src) return null;
  if (dimCache.has(src)) return dimCache.get(src)!;
  const file = path.join(PUBLIC, decodeURI(src));
  if (!src.startsWith('/') || !fs.existsSync(file)) {
    errors.push(`${where}: image ${src} is not in public/`);
    dimCache.set(src, null);
    return null;
  }
  const meta = await sharp(file).metadata();
  const img = { src, width: meta.width ?? 1600, height: meta.height ?? 900 };
  dimCache.set(src, img);
  return img;
}

const textOf = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Pass 1: read every post, so post links can be checked against the full set.
const sources = LOCALES.flatMap((locale) => {
  const dir = path.join(CONTENT, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({ locale, file: path.join(dir, f), ...parse(path.join(dir, f)) }));
});
const slugs = { en: new Set<string>(), de: new Set<string>() };
for (const s of sources) slugs[s.locale].add(s.meta.slug ?? path.basename(s.file, '.md'));

const posts: BlogPost[] = [];
for (const s of sources) {
  const slug = s.meta.slug ?? path.basename(s.file, '.md');
  const where = `content/blog/${s.locale}/${slug}.md`;
  if (!s.meta.title) errors.push(`${where}: missing title`);
  if (!s.meta.date) errors.push(`${where}: missing date`);
  if (s.meta.author && !BLOG_AUTHORS[s.meta.author]) errors.push(`${where}: unknown author "${s.meta.author}" (add it to src/data/blogAuthors.ts)`);

  let html = await marked.parse(s.body, { gfm: true });

  // Images: must exist; add intrinsic size (no layout shift) and lazy loading.
  const imgs = [...html.matchAll(/<img src="([^"]+)"([^>]*)>/g)];
  for (const [whole, src, rest] of imgs) {
    const img = await image(src, where);
    const size = img ? ` width="${img.width}" height="${img.height}"` : '';
    html = html.replace(whole, `<img src="${src}"${rest}${size} loading="lazy" decoding="async">`);
  }

  // Links: /post/ targets must exist; external links open in a new tab.
  html = html.replace(/<a href="([^"]+)"/g, (whole, href: string) => {
    const post = href.match(/^(?:\/de)?\/post\/([^/?#]+)/);
    if (post) {
      const loc = href.startsWith('/de/') ? 'de' : 'en';
      if (!slugs[loc].has(post[1])) errors.push(`${where}: links to missing post ${href}`);
      return whole;
    }
    if (/^https?:\/\//.test(href) && !/^https?:\/\/(www\.)?myfundbox\.com/.test(href)) {
      return `<a href="${href}" target="_blank" rel="noopener noreferrer"`;
    }
    return whole;
  });

  const text = textOf(html);
  const wordCount = text.split(' ').filter(Boolean).length;
  const fallback = text.length > 160 ? `${text.slice(0, 157).replace(/\s+\S*$/, '')}…` : text;
  const date = s.meta.date ?? '1970-01-01';
  const updated = s.meta.updated && s.meta.updated > date ? s.meta.updated : date;

  posts.push({
    slug,
    locale: s.locale,
    title: s.meta.title ?? slug,
    description: s.meta.description ?? fallback,
    date,
    updated,
    category: s.meta.category ?? null,
    author: s.meta.author ?? null,
    image: await image(s.meta.image ?? null, where),
    thumbnail: await image(s.meta.thumbnail ?? null, where),
    imageAlt: s.meta.imageAlt ?? s.meta.title ?? '',
    wordCount,
    readingMinutes: Math.max(1, Math.round(wordCount / 220)),
  });

  const bodyFile = path.join(PUBLIC, 'blog', slug, `body.${s.locale}.json`);
  fs.mkdirSync(path.dirname(bodyFile), { recursive: true });
  fs.writeFileSync(bodyFile, JSON.stringify({ html }));
}

if (errors.length) {
  console.error(`Blog build failed:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}

posts.sort((a, b) => a.locale.localeCompare(b.locale) || b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
fs.writeFileSync(
  OUT,
  `/* eslint-disable */
// GENERATED by scripts/build-blog.ts from content/blog/. Do not edit by hand: change the Markdown
// and run \`npm run build:blog\`.
import type { BlogPost } from './blogPosts';

export const BLOG_POSTS: BlogPost[] = ${JSON.stringify(posts, null, 2)};
`,
);
console.log(`Blog: ${posts.length} posts (${posts.filter((p) => p.locale === 'en').length} en, ${posts.filter((p) => p.locale === 'de').length} de).`);
