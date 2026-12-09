/**
 * One-off importer: Webflow CMS "Blog Posts" CSV export → Markdown posts.
 *
 *   npx tsx scripts/import-blog-csv.ts "<path to export.csv>" [--locale en|de] [--no-images] [--only slug,slug]
 *
 * --only writes just those posts (drafts included) and leaves every other file and the report alone.
 *
 * For every published item (Archived = false, Draft = false) it writes
 *   content/blog/<locale>/<slug>.md   front matter + Markdown body
 *   public/blog/<slug>/<file>         main image, thumbnail and inline images (downloaded once)
 *
 * The body is converted from the CMS rich text (HTML) with turndown. While converting it:
 *  - links to another post (myfundbox.com/post/<slug>) become /post/<slug> if that post is
 *    published, otherwise the link is dropped and its text kept;
 *  - links to docs.myfundbox.com (empty placeholder), blog.myfundbox.com (retired) and internal
 *    SharePoint / OneNote URLs are dropped, text kept;
 *  - heading levels are shifted so the highest one in a post becomes <h2> (the page owns <h1>).
 * Re-running is safe: images already on disk are not downloaded again, Markdown is overwritten.
 * Manual edits made after the German import (2026-12-09) that a re-run would undo:
 *  - two duplicate posts deleted and redirected instead (see '/post/' entries in src/data/redirects.ts);
 *  - corrected `description` in four posts whose CMS summary belonged to another post:
 *    7-beste-umsatzsteuer-konforme-…, der-boom-der-wellness-economy-…, warum-edtech-…, die-wahrheit-uber-heutige-fitnessstudio-…
 * Afterwards run `npm run build:blog` (also part of `npm run build`).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import TurndownService from 'turndown';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const args = process.argv.slice(2);
const csvPath = args.find((a) => !a.startsWith('--'));
const locale = (args[args.indexOf('--locale') + 1] && args.includes('--locale') ? args[args.indexOf('--locale') + 1] : 'en') as 'en' | 'de';
const skipImages = args.includes('--no-images');
const only = args.includes('--only') ? (args[args.indexOf('--only') + 1] ?? '').split(',').filter(Boolean) : null;
if (!csvPath) {
  console.error('Usage: tsx scripts/import-blog-csv.ts <export.csv> [--locale en|de] [--no-images]');
  process.exit(1);
}

/** RFC 4180 CSV parser (quoted fields, doubled quotes, newlines inside quotes). */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((f) => f.trim()));
}

const raw = fs.readFileSync(csvPath, 'utf8').replace(/^﻿/, '');
const [header, ...records] = parseCsv(raw);
const items = records.map((r) => Object.fromEntries(header.map((h, i) => [h.trim(), (r[i] ?? '').trim()])) as Record<string, string>);

// Webflow keeps an item live after it is set back to Draft if it was published before (it then has a
// "Published On" date and stays in the live sitemap), so those count as published too.
const published = items.filter((it) => it['Archived'] !== 'true' && (it['Draft'] !== 'true' || !!it['Published On']) && it['Slug']);
if (only) {
  for (const slug of only) {
    const it = items.find((i) => i['Slug'] === slug);
    if (!it) throw new Error(`--only: no item with slug ${slug}`);
    if (!published.includes(it)) published.push(it);
  }
}
const toWrite = only ? published.filter((it) => only.includes(it['Slug'])) : published;
const publishedSlugs = new Set(published.map((it) => it['Slug']));
console.log(`${items.length} items in the export, ${published.length} published.`);

/** Category names as shown on the live blog; reference ids that never resolved are dropped. */
function category(value: string): string | null {
  const v = value.trim();
  if (!v || /^[0-9a-f]{24,}$/i.test(v)) return null;
  return v;
}

/** Webflow dates look like "Thu Jan 25 2024 10:33:17 GMT+0000 (Coordinated Universal Time)". */
function isoDate(value: string): string | null {
  if (!value) return null;
  const d = new Date(value.replace(/\s*\(.*\)$/, ''));
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

const POST_LINK = /^https?:\/\/(?:www\.)?myfundbox\.com\/(?:de\/)?post\/([a-z0-9-]+)\/?(?:[?#].*)?$/i;
const DROP_LINK = /^https?:\/\/(?:[a-z0-9-]+\.)*(docs\.myfundbox\.com|blog\.myfundbox\.com|sharepoint\.com|officeapps\.live\.com)/i;

const report = { droppedLinks: [] as string[], failedImages: [] as string[] };

/** Rewrites one <a …>text</a>; returns the text alone when the link is dropped. */
function rewriteAnchors(html: string, slug: string): string {
  return html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (whole, attrs: string, inner: string) => {
    const href = (attrs.match(/href="([^"]*)"/i)?.[1] ?? '').replace(/&amp;/g, '&');
    const post = href.match(POST_LINK);
    if (post) {
      if (publishedSlugs.has(post[1])) return `<a href="${locale === 'de' ? '/de' : ''}/post/${post[1]}">${inner}</a>`;
      // A German post may link to an English post that is already imported.
      if (locale === 'de' && fs.existsSync(path.join(ROOT, 'content', 'blog', 'en', `${post[1]}.md`))) return `<a href="/post/${post[1]}">${inner}</a>`;
      report.droppedLinks.push(`${slug}: ${href} (post not published)`);
      return inner;
    }
    if (!href || DROP_LINK.test(href)) {
      if (href) report.droppedLinks.push(`${slug}: ${href}`);
      return inner;
    }
    return `<a href="${href.replace(/&/g, '&amp;')}">${inner}</a>`;
  });
}

/** Shift heading levels so the highest heading used becomes h2. */
function normalizeHeadings(html: string): string {
  const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  if (!levels.length) return html;
  const shift = Math.min(...levels) - 2;
  if (shift === 0) return html;
  return html.replace(/<(\/?)h([1-6])\b/gi, (_m, slash: string, n: string) => `<${slash}h${Math.min(6, Math.max(2, Number(n) - shift))}`);
}

function cleanHtml(html: string): string {
  return html
    .replace(/\s(id|class|style|loading|width|height|data-[a-z-]+)="[^"]*"/gi, '')
    .replace(/‍/g, '')
    .replace(/<p>\s*(&nbsp;|\s)*\s*<\/p>/gi, '')
    .replace(/(&nbsp;\s*)+/g, ' ');
}

/* ---------- images ---------- */

const imageQueue = new Map<string, { url: string; file: string }>(); // key: dest path

function imageFileName(url: string, used: Set<string>): string {
  let base = decodeURIComponent(url.split('?')[0].split('/').pop() ?? 'image');
  base = base.replace(/^[0-9a-f]{20,}_/i, '').replace(/^[0-9a-f]{20,}_/i, ''); // Webflow id prefixes
  const ext = (base.match(/\.(png|jpe?g|gif|webp|svg|avif)$/i)?.[1] ?? 'png').toLowerCase().replace('jpeg', 'jpg');
  let stem = base
    .replace(/\.[a-z0-9]+$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/, '') || 'image';
  let name = `${stem}.${ext}`;
  for (let n = 2; used.has(name); n++) name = `${stem}-${n}.${ext}`;
  used.add(name);
  return name;
}

/** Registers an image for download and returns its public path. */
function localImage(url: string, slug: string, used: Set<string>, preferred?: string): string {
  const name = preferred ?? imageFileName(url, used);
  const rel = `/blog/${slug}/${name}`;
  imageQueue.set(path.join(ROOT, 'public', rel), { url, file: rel });
  return rel;
}

async function download(url: string, dest: string): Promise<boolean> {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) return true;
  const candidates = [url, url.replace('uploads-ssl.webflow.com', 'cdn.prod.website-files.com')];
  for (const u of [...new Set(candidates)]) {
    try {
      const res = await fetch(u);
      if (!res.ok) continue;
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
      return true;
    } catch {
      /* try next */
    }
  }
  return false;
}

/* ---------- conversion ---------- */

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced', emDelimiter: '*' });
turndown.addRule('figure', {
  filter: 'figure',
  replacement: (_content, node) => {
    const el = node as unknown as { querySelector: (s: string) => { getAttribute: (a: string) => string | null; textContent: string } | null };
    const img = el.querySelector('img');
    if (!img) return '';
    const caption = el.querySelector('figcaption')?.textContent.replace(/\s+/g, ' ').trim() ?? '';
    const alt = (img.getAttribute('alt') ?? '').replace('__wf_reserved_inherit', '').trim() || caption;
    return `\n\n![${alt.replace(/[[\]]/g, '')}](${img.getAttribute('src')})${caption ? `\n*${caption}*` : ''}\n\n`;
  },
});

function yaml(value: string | null): string {
  return value === null ? 'null' : JSON.stringify(value);
}

const outDir = path.join(ROOT, 'content', 'blog', locale);
fs.mkdirSync(outDir, { recursive: true });

for (const it of toWrite) {
  const slug = it['Slug'];
  const used = new Set<string>();
  let html = it['Post Body'] || '';
  html = normalizeHeadings(cleanHtml(rewriteAnchors(html, slug)));
  // Inline images → local copies.
  html = html.replace(/<img\b([^>]*)>/gi, (_m, attrs: string) => {
    const src = attrs.match(/src="([^"]*)"/i)?.[1];
    if (!src) return '';
    const alt = attrs.match(/alt="([^"]*)"/i)?.[1] ?? '';
    const local = skipImages ? src : localImage(src.replace(/&amp;/g, '&'), slug, used);
    return `<img src="${local}" alt="${alt}">`;
  });
  const markdown = turndown
    .turndown(html)
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const main = it['Main Image'] ? (skipImages ? it['Main Image'] : localImage(it['Main Image'], slug, used, `cover${path.extname(imageFileName(it['Main Image'], new Set()))}`)) : null;
  const thumb = it['Thumbnail image'] ? (skipImages ? it['Thumbnail image'] : localImage(it['Thumbnail image'], slug, used, `thumbnail${path.extname(imageFileName(it['Thumbnail image'], new Set()))}`)) : null;

  const date = isoDate(it['Date']) ?? isoDate(it['Published On']) ?? isoDate(it['Created On']);
  let updated = isoDate(it['Post modified date']) ?? isoDate(it['Updated On']) ?? date;
  if (date && updated && updated < date) updated = date;

  const description = it['Post Summary'].replace(/\s+/g, ' ').trim() || null;
  const imageAlt = it['Image title'].trim() || it['Name'].trim();

  const front = [
    '---',
    `title: ${yaml(it['Name'].replace(/\s+/g, ' ').trim())}`,
    `slug: ${yaml(slug)}`,
    `locale: ${yaml(locale)}`,
    `description: ${yaml(description)}`,
    `date: ${yaml(date)}`,
    `updated: ${yaml(updated)}`,
    `category: ${yaml(category(it['Blog Category']))}`,
    `author: ${yaml(it['Author'] || null)}`,
    `image: ${yaml(main)}`,
    `thumbnail: ${yaml(thumb)}`,
    `imageAlt: ${yaml(imageAlt)}`,
    '---',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(outDir, `${slug}.md`), `${front}${markdown}\n`, 'utf8');
}

if (!skipImages) {
  const jobs = [...imageQueue.entries()];
  let next = 0;
  let done = 0;
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (next < jobs.length) {
        const [dest, { url, file }] = jobs[next++];
        if (!(await download(url, dest))) report.failedImages.push(`${file} ← ${url}`);
        if (++done % 50 === 0) console.log(`  images ${done}/${jobs.length}`);
      }
    }),
  );
  console.log(`${jobs.length} images referenced, ${report.failedImages.length} failed.`);
  // Never leave a reference to an image that is not on disk.
  const missing = new Set(jobs.filter(([dest]) => !fs.existsSync(dest)).map(([, j]) => j.file));
  if (missing.size) {
    for (const name of fs.readdirSync(outDir)) {
      if (only && !only.includes(name.replace(/\.md$/, ''))) continue;
      const file = path.join(outDir, name);
      let md = fs.readFileSync(file, 'utf8');
      for (const m of missing) md = md.split(`"${m}"`).join('null'); // front matter
      // Inline images sit on their own line (optionally followed by an italic caption line).
      const lines = md.split('\n');
      const kept: string[] = [];
      for (let i = 0; i < lines.length; i++) {
        if ([...missing].some((m) => lines[i].includes(`](${m})`))) {
          if (/^\*.*\*$/.test(lines[i + 1] ?? '')) i++;
          continue;
        }
        kept.push(lines[i]);
      }
      fs.writeFileSync(file, kept.join('\n'));
    }
  }
}

const reportPath = path.join(ROOT, 'content', 'blog', `import-report-${locale}.txt`);
if (only) {
  console.log(`Wrote ${toWrite.length} post(s): ${only.join(', ')}. Dropped links: ${report.droppedLinks.length}, failed images: ${report.failedImages.length}.`);
  for (const l of [...report.droppedLinks, ...report.failedImages]) console.log('  ' + l);
  process.exit(0);
}
fs.writeFileSync(
  reportPath,
  [`Imported ${published.length} ${locale} posts.`, '', 'Dropped links:', ...report.droppedLinks, '', 'Images that could not be downloaded:', ...report.failedImages].join('\n') + '\n',
);
console.log(`Wrote ${published.length} posts to content/blog/${locale}/ and ${path.relative(ROOT, reportPath)}.`);
