import type { LocaleCode } from '../utils/formatting';
import { BLOG_AUTHORS, BLOG_TEAM_AUTHOR } from './blogAuthors';
import { BLOG_POSTS } from './blogPosts.generated';

/**
 * Blog posts from content/blog/<locale>/*.md, compiled by scripts/build-blog.ts into
 * blogPosts.generated.ts (metadata, shipped to the browser) and
 * public/blog/<slug>/body.<locale>.json (the rendered HTML body, read on the server and fetched
 * by the browser only when a post is opened without a server render).
 */
export interface BlogImage {
  src: string;
  width: number;
  height: number;
}

export interface BlogPost {
  slug: string;
  locale: LocaleCode;
  title: string;
  description: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** Last-modified date, YYYY-MM-DD (never before `date`). */
  updated: string;
  category: string | null;
  /** Author slug (see blogAuthors.ts), or null for the MYFUNDBOX team. */
  author: string | null;
  image: BlogImage | null;
  thumbnail: BlogImage | null;
  imageAlt: string;
  wordCount: number;
  readingMinutes: number;
}

export { BLOG_POSTS };

export const BLOG_INDEX_PATH = '/blog-myfundbox';
export const BLOG_PAGE_SIZE = 12;

export const postPath = (p: Pick<BlogPost, 'slug' | 'locale'>) => `${p.locale === 'de' ? '/de' : ''}/post/${p.slug}`;
export const blogBodyUrl = (slug: string, locale: LocaleCode) => `/blog/${slug}/body.${locale}.json`;

export function authorName(p: BlogPost, locale: LocaleCode = p.locale): string {
  return (p.author && BLOG_AUTHORS[p.author]?.name) || BLOG_TEAM_AUTHOR[locale];
}

/** Newest first; ties broken by title so the order is stable. */
export function sortPosts(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

/**
 * Posts listed on a locale's blog index. German has its own posts once they are imported;
 * until then the German index lists the English posts.
 */
export function postsForIndex(locale: LocaleCode, source: BlogPost[] = BLOG_POSTS): BlogPost[] {
  const own = source.filter((p) => p.locale === locale);
  return sortPosts(own.length ? own : source.filter((p) => p.locale === 'en'));
}

export function pageCount(total: number): number {
  return Math.max(1, Math.ceil(total / BLOG_PAGE_SIZE));
}

/** Path of index page n (1-based) for a locale. */
export function indexPagePath(locale: LocaleCode, n: number): string {
  const base = `${locale === 'de' ? '/de' : ''}${BLOG_INDEX_PATH}`;
  return n <= 1 ? base : `${base}/page/${n}`;
}

export function findPost(locale: LocaleCode, slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.locale === locale && p.slug === slug);
}

/** Categories in use, most posts first. */
export function categoriesOf(posts: BlogPost[]): string[] {
  const counts = new Map<string, number>();
  for (const p of posts) if (p.category) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([c]) => c);
}

/**
 * The rendered body of a post, read synchronously from public/ when running in Node (dev server,
 * static export, tests). Returns null in the browser, where the body comes from the server-rendered
 * page or is fetched from blogBodyUrl().
 */
export function readBlogBodySync(slug: string, locale: LocaleCode): string | null {
  if (typeof window !== 'undefined') return null;
  const proc = (globalThis as { process?: { getBuiltinModule?: (id: string) => unknown; cwd: () => string } }).process;
  if (!proc?.getBuiltinModule) return null;
  const fs = proc.getBuiltinModule('node:fs') as typeof import('fs');
  const path = proc.getBuiltinModule('node:path') as typeof import('path');
  for (const root of ['public', 'dist']) {
    const file = path.join(proc.cwd(), root, 'blog', slug, `body.${locale}.json`);
    if (fs.existsSync(file)) return (JSON.parse(fs.readFileSync(file, 'utf8')) as { html: string }).html;
  }
  return null;
}

/** "25 Jan 2024" / "25. Jan. 2024", parsed as a calendar date (no timezone shift). */
export function formatBlogDate(iso: string, locale: LocaleCode): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(locale === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

/** Category names as shown to German readers (the posts keep the English category key). */
const CATEGORY_DE: Record<string, string> = { Product: 'Produkt', Payments: 'Zahlungen', Announcements: 'Neuigkeiten', Pricing: 'Preise' };
export const categoryLabel = (c: string, locale: LocaleCode) => (locale === 'de' ? CATEGORY_DE[c] ?? c : c);
