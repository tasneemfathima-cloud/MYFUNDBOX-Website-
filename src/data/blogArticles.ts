import type { LocaleCode } from '../utils/formatting';
import { BLOG_INDEX_PATH, BLOG_POSTS, postPath, type BlogPost } from './blogPosts';

/**
 * Article cards for the homepage Resources section, built from the migrated blog
 * (content/blog/, see src/data/blogPosts.ts). URLs are local post pages (/post/<slug>).
 */
export interface BlogArticle {
  locale: LocaleCode;
  /** Path of the post on this site, e.g. /post/<slug>. */
  url: string;
  title: string;
  description: string;
  image: string | null;
  category: string | null;
  /** Publication date (YYYY-MM-DD). */
  publishedAt: string | null;
  /** Last-modified date (YYYY-MM-DD). */
  updatedAt: string | null;
}

export function toArticle(p: BlogPost): BlogArticle {
  return {
    locale: p.locale,
    url: postPath(p),
    title: p.title,
    description: p.description,
    image: (p.thumbnail ?? p.image)?.src ?? null,
    category: p.category,
    publishedAt: p.date,
    updatedAt: p.updated,
  };
}

export const BLOG_ARTICLES: BlogArticle[] = BLOG_POSTS.map(toArticle);

/** The date a card shows, and whether it is a publication or a last-updated date. */
export function articleDate(a: BlogArticle): { iso: string; kind: 'published' | 'updated' } | null {
  if (a.publishedAt) return { iso: a.publishedAt, kind: 'published' };
  if (a.updatedAt) return { iso: a.updatedAt, kind: 'updated' };
  return null;
}

/** Newest first (publication date, else last-modified), for the given locale; falls back to English. */
export function latestArticles(locale: LocaleCode, count = 3, source: BlogArticle[] = BLOG_ARTICLES): BlogArticle[] {
  const pick = (l: LocaleCode) =>
    source
      .filter((a) => a.locale === l)
      .sort((a, b) => (articleDate(b)?.iso ?? '').localeCompare(articleDate(a)?.iso ?? ''))
      .slice(0, count);
  const own = pick(locale);
  return own.length >= count || locale === 'en' ? own : pick('en');
}

/** Blog index, per locale. */
export const BLOG_INDEX_URL: Record<LocaleCode, string> = {
  en: BLOG_INDEX_PATH,
  de: `/de${BLOG_INDEX_PATH}`,
};
