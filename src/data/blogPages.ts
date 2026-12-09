import type { PageMetadataEntry } from './pagesRegistry';
import { SITE_CONFIG } from './siteConfig';
import type { LocaleCode } from '../utils/formatting';
import {
  BLOG_PAGE_SIZE,
  BLOG_POSTS,
  authorName,
  indexPagePath,
  pageCount,
  postPath,
  postsForIndex,
  type BlogPost,
} from './blogPosts';

/*
 * Registry entries for the blog: one page per post (/post/<slug>, /de/post/<slug>) and the
 * paginated index (/blog-myfundbox, /blog-myfundbox/page/<n>, same under /de). Being in the
 * registry gives them prerendering, the sitemap, canonical and hreflang tags and, for posts,
 * Article structured data with the real dates and author.
 */

const MIN_TITLE = 30;
const MAX_TITLE = 60;

/** The first candidate whose length fits the 30–60 character window the SEO audit checks. */
function fitPostTitle(title: string): string {
  const t = title.replace(/\s+/g, ' ').trim();
  const cut = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/[\s,:;–-]+\S*$/, '')}…`);
  const candidates = [`${t} | MYFUNDBOX Blog`, `${t} | MYFUNDBOX`, t, `${t} | MYFUNDBOX Subscription Billing Blog`, cut(t, MAX_TITLE)];
  return candidates.find((c) => c.length >= MIN_TITLE && c.length <= MAX_TITLE) ?? cut(t, MAX_TITLE);
}

const COPY = {
  en: {
    home: 'Home',
    blog: 'Blog',
    title: 'MYFUNDBOX Blog: Subscription Billing Insights',
    pageSuffix: (n: number) => `, Page ${n}`,
    h1: 'The MYFUNDBOX blog',
    description:
      'Articles on subscription billing, recurring revenue, payments, dunning, e-invoicing and pricing for SaaS, e-learning, healthcare and wellness businesses.',
    summary:
      'Practical articles from the MYFUNDBOX team on subscription billing, recurring payments, failed-payment recovery, e-invoicing, pricing models and revenue reporting, written for SaaS companies, e-learning platforms, healthcare and wellness providers and the finance teams behind them.',
  },
  de: {
    home: 'Startseite',
    blog: 'Blog',
    title: 'MYFUNDBOX Blog: Wissen zu Abo-Abrechnung',
    pageSuffix: (n: number) => `, Seite ${n}`,
    h1: 'Der MYFUNDBOX Blog',
    description:
      'Artikel zu Abo-Abrechnung, wiederkehrenden Umsätzen, Zahlungen, Mahnwesen, E-Rechnungen und Preismodellen für SaaS-, E-Learning-, Gesundheits- und Wellness-Unternehmen.',
    summary:
      'Praxisnahe Artikel des MYFUNDBOX-Teams zu Abo-Abrechnung, wiederkehrenden Zahlungen, der Rettung fehlgeschlagener Zahlungen, E-Rechnungen, Preismodellen und Umsatzberichten, geschrieben für SaaS-Unternehmen, E-Learning-Plattformen, Gesundheits- und Wellness-Anbieter und ihre Finanzteams.',
  },
} as const;

const AUTHOR_ID = SITE_CONFIG.authors[0].id;

function postPage(p: BlogPost): PageMetadataEntry {
  const c = COPY[p.locale];
  return {
    path: postPath(p),
    category: 'blog',
    locale: p.locale,
    title: fitPostTitle(p.title),
    description: p.description,
    h1: p.title,
    aeoSummary: p.description,
    breadcrumbs: [
      { label: c.home, href: p.locale === 'de' ? '/de' : '/' },
      { label: c.blog, href: indexPagePath(p.locale, 1) },
      { label: p.title, href: postPath(p) },
    ],
    lastUpdated: p.updated,
    authorId: AUTHOR_ID,
    sections: [],
    faqs: [],
    priority: 0.5,
    blog: { kind: 'post', slug: p.slug },
    article: {
      datePublished: p.date,
      dateModified: p.updated,
      authorName: authorName(p),
      image: p.image?.src ?? null,
    },
  };
}

function indexPages(locale: LocaleCode): PageMetadataEntry[] {
  const posts = postsForIndex(locale);
  if (!posts.length) return [];
  const c = COPY[locale];
  const newest = posts.reduce((m, p) => (p.updated > m ? p.updated : m), posts[0].updated);
  return Array.from({ length: pageCount(posts.length) }, (_, i) => {
    const n = i + 1;
    const path = indexPagePath(locale, n);
    return {
      path,
      category: 'blog' as const,
      locale,
      title: n === 1 ? c.title : `${c.title}${c.pageSuffix(n)}`,
      description: n === 1 ? c.description : `${c.description} ${c.pageSuffix(n).replace(/^, /, '')}.`,
      h1: n === 1 ? c.h1 : `${c.h1}${c.pageSuffix(n)}`,
      aeoSummary: c.summary,
      breadcrumbs: [
        { label: c.home, href: locale === 'de' ? '/de' : '/' },
        { label: c.blog, href: indexPagePath(locale, 1) },
      ],
      lastUpdated: n === 1 ? newest : posts[Math.min(posts.length - 1, i * BLOG_PAGE_SIZE)].updated,
      authorId: AUTHOR_ID,
      sections: [],
      faqs: [],
      priority: n === 1 ? 0.7 : 0.3,
      blog: { kind: 'index' as const, page: n },
    };
  });
}

/**
 * Long titles can shorten to the same 60 characters (e.g. two posts that start alike). Later
 * duplicates get the publication year, and failing that a number, so every <title> stays unique.
 */
function uniqueTitles(pages: PageMetadataEntry[]): PageMetadataEntry[] {
  const seen = new Set<string>();
  return pages.map((p) => {
    let title = p.title;
    if (seen.has(title)) {
      const base = p.h1.replace(/s+/g, ' ').trim();
      const cut = (n: number) => (base.length <= n ? base : `${base.slice(0, n - 1).replace(/[s,:;–-]+S*$/, '')}…`);
      const year = p.article?.datePublished.slice(0, 4) ?? '';
      title = [`${cut(52)} (${year})`, ...Array.from({ length: 9 }, (_, i) => `${cut(54)} (${i + 2})`)].find((t) => !seen.has(t))!;
    }
    seen.add(title);
    return title === p.title ? p : { ...p, title };
  });
}

export const BLOG_PAGES: PageMetadataEntry[] = uniqueTitles([...indexPages('en'), ...indexPages('de'), ...BLOG_POSTS.map(postPage)]);
