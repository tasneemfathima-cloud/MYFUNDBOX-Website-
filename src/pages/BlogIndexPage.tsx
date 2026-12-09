import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import type { PageMetadataEntry } from '../data/pagesRegistry';
import { BLOG_PAGE_SIZE, categoriesOf, categoryLabel, indexPagePath, pageCount, postsForIndex } from '../data/blogPosts';
import { AppLink, PageHero } from '../components/ReusableBlocks';
import { BlogCard } from '../components/blog/BlogCard';

/*
 * Blog index (/blog-myfundbox and /blog-myfundbox/page/<n>, same under /de): newest first,
 * BLOG_PAGE_SIZE posts per page. "All" pages are real URLs, so every post is reachable by a plain
 * link. A category filter narrows the list in the browser and pages through it without leaving
 * the page.
 */

const COPY = {
  en: {
    filterLabel: 'Filter by category',
    all: 'All',
    pages: 'Blog pages',
    prev: 'Previous',
    next: 'Next',
    page: (n: number) => `Page ${n}`,
    count: (n: number) => `${n} articles`,
    englishNote: '',
  },
  de: {
    filterLabel: 'Nach Kategorie filtern',
    all: 'Alle',
    pages: 'Blogseiten',
    prev: 'Zurück',
    next: 'Weiter',
    page: (n: number) => `Seite ${n}`,
    count: (n: number) => `${n} Artikel`,
    englishNote: 'Die Artikel erscheinen derzeit auf Englisch.',
  },
} as const;

function Pager({
  current,
  total,
  label,
  copy,
  hrefFor,
  onSelect,
}: {
  current: number;
  total: number;
  label: string;
  copy: (typeof COPY)['en'] | (typeof COPY)['de'];
  hrefFor?: (n: number) => string;
  onSelect?: (n: number) => void;
}) {
  if (total <= 1) return null;
  const item = (n: number, children: React.ReactNode, extra = '', aria?: string) => {
    const cls = `inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-full px-3 font-ui text-[14px] transition-colors ${extra}`;
    if (hrefFor)
      return (
        <AppLink href={hrefFor(n)} className={cls} aria-label={aria} aria-current={n === current && !aria ? 'page' : undefined}>
          {children}
        </AppLink>
      );
    return (
      <button type="button" onClick={() => onSelect?.(n)} className={`${cls} cursor-pointer`} aria-label={aria} aria-current={n === current && !aria ? 'page' : undefined}>
        {children}
      </button>
    );
  };
  const plain = 'text-muted hover:bg-soft hover:text-ink';
  return (
    <nav aria-label={label} className="mt-14 flex flex-wrap items-center justify-center gap-1.5">
      {current > 1 && item(current - 1, <><ChevronLeft className="h-4 w-4" aria-hidden="true" />{copy.prev}</>, plain, copy.prev)}
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <React.Fragment key={n}>{item(n, n, n === current ? 'bg-ink text-on-ink font-semibold' : plain)}</React.Fragment>
      ))}
      {current < total && item(current + 1, <>{copy.next}<ChevronRight className="h-4 w-4" aria-hidden="true" /></>, plain, copy.next)}
    </nav>
  );
}

export function BlogIndexPage({ page }: { page: PageMetadataEntry }) {
  const { locale } = useRouter();
  const copy = COPY[locale] ?? COPY.en;
  const posts = useMemo(() => postsForIndex(locale), [locale]);
  const categories = useMemo(() => categoriesOf(posts), [posts]);
  const routePage = page.blog?.kind === 'index' ? page.blog.page : 1;

  const [category, setCategory] = useState<string | null>(null);
  const [filteredPage, setFilteredPage] = useState(1);

  const list = category ? posts.filter((p) => p.category === category) : posts;
  const current = category ? filteredPage : routePage;
  const total = pageCount(list.length);
  const shown = list.slice((current - 1) * BLOG_PAGE_SIZE, current * BLOG_PAGE_SIZE);
  const featureFirst = !category && current === 1;

  const choose = (c: string | null) => {
    setCategory(c);
    setFilteredPage(1);
  };

  const chip = (value: string | null, label: string) => {
    const active = category === value;
    return (
      <button
        key={label}
        type="button"
        aria-pressed={active}
        onClick={() => choose(value)}
        className={`cursor-pointer rounded-full border px-4 py-2 font-ui text-[14px] transition-colors ${
          active ? 'border-ink bg-ink text-on-ink' : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink'
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <>
      <PageHero breadcrumbs={page.breadcrumbs} title={page.h1} summary={page.aeoSummary} />
      <div className="container-x py-12 md:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap gap-2">
            {chip(null, copy.all)}
            {categories.map((c) => chip(c, categoryLabel(c, locale)))}
          </div>
          <p className="font-ui text-[14px] text-subtle" aria-live="polite">
            {copy.count(list.length)}
            {copy.englishNote && <span className="block md:inline md:before:mx-2 md:before:content-['–']">{copy.englishNote}</span>}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <div key={`${p.locale}-${p.slug}`} className={featureFirst && i === 0 ? 'sm:col-span-2 lg:col-span-3' : ''}>
              <BlogCard post={p} locale={locale} featured={featureFirst && i === 0} />
            </div>
          ))}
        </div>

        {category ? (
          <Pager current={current} total={total} label={copy.pages} copy={copy} onSelect={(n) => {
            setFilteredPage(n);
            if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
          }} />
        ) : (
          <Pager current={current} total={total} label={copy.pages} copy={copy} hrefFor={(n) => indexPagePath(locale, n)} />
        )}
      </div>
    </>
  );
}
