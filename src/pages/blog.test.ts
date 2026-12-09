import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import { render, textOf } from './claimRules';
import { ALL_PAGES, pageExists } from '../data/pagesRegistry';
import { BLOG_AUTHORS } from '../data/blogAuthors';
import {
  BLOG_PAGE_SIZE,
  BLOG_POSTS,
  indexPagePath,
  pageCount,
  postPath,
  postsForIndex,
  readBlogBodySync,
} from '../data/blogPosts';
import { buildJsonLdGraph, generateSitemapXml, renderHeadTagsHtml } from '../utils/seoGenerators';
import { resolveRedirect } from '../data/redirects';
import { latestArticles } from '../data/blogArticles';
import { INTEGRATION_READING, INTEGRATION_READING_DE } from '../data/strategicContent';

/*
 * The blog migrated from Webflow (2026-12-09): Markdown in content/blog/<locale>/, compiled by
 * scripts/build-blog.ts. These checks run over every post.
 */

const BASE = 'https://web.myfundbox.com';
const PUBLIC = path.resolve('public');
const main = (html: string) => html.slice(html.indexOf('id="main-content"'), html.indexOf('<footer'));

test('the blog has the posts that are live on myfundbox.com', () => {
  assert.ok(BLOG_POSTS.length >= 150, `only ${BLOG_POSTS.length} posts`);
  const slugs = BLOG_POSTS.map((p) => `${p.locale}/${p.slug}`);
  assert.equal(new Set(slugs).size, slugs.length, 'duplicate slugs');
});

test('every post is registered, renders its title and body, and names a known author', () => {
  for (const p of BLOG_POSTS) {
    assert.ok(pageExists(postPath(p)), `${postPath(p)} is not registered`);
    if (p.author) assert.ok(BLOG_AUTHORS[p.author], `${p.slug}: unknown author ${p.author}`);
    const body = readBlogBodySync(p.slug, p.locale);
    assert.ok(body && body.length > 200, `${p.slug}: body missing`);
    const html = render(postPath(p));
    const m = main(html);
    assert.ok(m.includes('id="post-body"'), `${p.slug}: body not rendered`);
    assert.ok(textOf(m).split(/\s+/).length >= 150, `${p.slug}: thin page`);
  }
});

test('every image a post uses exists in public/', () => {
  const missing: string[] = [];
  for (const p of BLOG_POSTS) {
    for (const img of [p.image, p.thumbnail]) if (img && !fs.existsSync(path.join(PUBLIC, decodeURI(img.src)))) missing.push(`${p.slug}: ${img.src}`);
    const body = readBlogBodySync(p.slug, p.locale) ?? '';
    for (const [, src] of body.matchAll(/<img src="([^"]+)"/g)) {
      if (!src.startsWith('/')) missing.push(`${p.slug}: remote image ${src}`);
      else if (!fs.existsSync(path.join(PUBLIC, decodeURI(src)))) missing.push(`${p.slug}: ${src}`);
    }
  }
  assert.deepEqual(missing, []);
});

test('no link anywhere points to a /post/ slug that does not exist', () => {
  const dead: string[] = [];
  const check = (where: string, html: string) => {
    for (const [, href] of html.matchAll(/href="((?:\/de)?\/post\/[^"#?]+)/g)) if (!pageExists(href)) dead.push(`${where} → ${href}`);
  };
  for (const p of BLOG_POSTS) check(postPath(p), readBlogBodySync(p.slug, p.locale) ?? '');
  for (const p of ALL_PAGES.filter((x) => x.blog?.kind !== 'post')) check(p.path, render(p.path));
  assert.deepEqual(dead, []);
});

test('post bodies do not link the empty docs site or internal SharePoint files', () => {
  for (const p of BLOG_POSTS) {
    const body = readBlogBodySync(p.slug, p.locale) ?? '';
    assert.doesNotMatch(body, /docs\.myfundbox\.com|sharepoint\.com|officeapps\.live\.com|blog\.myfundbox\.com/, p.slug);
  }
});

test('blog index lists posts newest first, paginated, with every post reachable', () => {
  for (const locale of ['en', 'de'] as const) {
    const posts = postsForIndex(locale);
    for (let i = 1; i < posts.length; i++) assert.ok(posts[i - 1].date >= posts[i].date, 'not newest first');
    const pages = pageCount(posts.length);
    const linked = new Set<string>();
    for (let n = 1; n <= pages; n++) {
      const html = render(indexPagePath(locale, n));
      const m = main(html);
      const hrefs = [...m.matchAll(/href="((?:\/de)?\/post\/[^"]+)"/g)].map((x) => x[1]);
      assert.equal(hrefs.length, Math.min(BLOG_PAGE_SIZE, posts.length - (n - 1) * BLOG_PAGE_SIZE), `${indexPagePath(locale, n)} card count`);
      hrefs.forEach((h) => linked.add(h));
      if (n < pages) assert.ok(m.includes(`href="${indexPagePath(locale, n + 1)}"`), `${indexPagePath(locale, n)} does not link the next page`);
      assert.match(m, /aria-label="(Filter by category|Nach Kategorie filtern)"/);
    }
    assert.equal(linked.size, posts.length, `${locale}: not every post is linked from the index`);
    assert.equal(postPath(posts[0]), [...linked][0], `${locale}: newest post is not first`);
  }
});

test('posts carry BlogPosting data with real dates and author, and are in the sitemap', () => {
  const sitemap = generateSitemapXml(BASE);
  for (const p of BLOG_POSTS.slice(0, 20)) {
    const page = ALL_PAGES.find((x) => x.path === postPath(p))!;
    const graph = buildJsonLdGraph(page, BASE)['@graph'] as Record<string, unknown>[];
    const article = graph.find((g) => g['@type'] === 'BlogPosting');
    assert.ok(article, `${p.slug}: no BlogPosting`);
    assert.equal(article.datePublished, p.date);
    assert.equal(article.dateModified, p.updated);
    assert.ok(sitemap.includes(`<loc>${BASE}${postPath(p)}</loc>`), `${p.slug} not in sitemap`);
    assert.match(renderHeadTagsHtml(page, BASE), new RegExp(`<link rel="canonical" href="${BASE}${postPath(p)}"`));
  }
});

test('the blog index has an English and a German version linked by hreflang', () => {
  const page = ALL_PAGES.find((p) => p.path === '/blog-myfundbox')!;
  const head = renderHeadTagsHtml(page, BASE);
  assert.match(head, /hreflang="de" href="https:\/\/web\.myfundbox\.com\/de\/blog-myfundbox"/);
  assert.match(head, /hreflang="en" href="https:\/\/web\.myfundbox\.com\/blog-myfundbox"/);
});

test('the old /blog placeholder redirects to the blog index', () => {
  assert.equal(pageExists('/blog'), false);
  assert.equal(resolveRedirect('/blog', pageExists), '/blog-myfundbox');
});

test('Resources section articles are the newest local posts', () => {
  const articles = latestArticles('en', 3);
  assert.equal(articles.length, 3);
  for (const a of articles) assert.ok(pageExists(a.url), `${a.url} is not a page`);
  assert.equal(articles[0].url, postPath(postsForIndex('en')[0]));
  // German falls back to the English posts until German posts are imported.
  assert.equal(latestArticles('de', 3).length, 3);
});

test('integration hubs link existing posts in their further-reading section', () => {
  for (const [hub, slugs] of Object.entries(INTEGRATION_READING)) {
    for (const slug of slugs ?? []) assert.ok(BLOG_POSTS.some((p) => p.slug === slug), `${hub}: unknown post ${slug}`);
    const en = render(hub);
    for (const slug of slugs ?? []) assert.ok(en.includes(`href="/post/${slug}"`), `${hub} does not link ${slug}`);
    const de = render(`/de${hub}`);
    for (const slug of slugs ?? []) {
      const deSlug = INTEGRATION_READING_DE[slug];
      if (deSlug) assert.ok(BLOG_POSTS.some((p) => p.slug === deSlug && p.locale === 'de'), `unknown German post ${deSlug}`);
      const href = deSlug ? `/de/post/${deSlug}` : `/post/${slug}`;
      assert.ok(de.includes(`href="${href}"`), `/de${hub} does not link ${href}`);
    }
  }
});

test('German posts keep their live /de/post/ addresses', () => {
  const de = BLOG_POSTS.filter((p) => p.locale === 'de');
  assert.equal(de.length, 73); // 75 on the live blog, 2 duplicates merged by redirect
  for (const p of de) assert.ok(!BLOG_POSTS.some((q) => q.locale === 'en' && q.slug === p.slug), `${p.slug} clashes with an English post`);
  const html = render(`/de/post/${de[0].slug}`);
  assert.ok(html.includes('lang="de"') || html.includes(de[0].title.slice(0, 20)), 'German post page does not render');
});
