import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import type { PageMetadataEntry } from '../data/pagesRegistry';
import {
  BLOG_POSTS,
  authorName,
  blogBodyUrl,
  categoryLabel,
  findPost,
  formatBlogDate,
  indexPagePath,
  readBlogBodySync,
  sortPosts,
} from '../data/blogPosts';
import { APP_LINKS } from '../data/siteConfig';
import { AppLink, PageHero } from '../components/ReusableBlocks';
import { useLocalHref } from '../utils/navLinks';
import { BlogCard } from '../components/blog/BlogCard';

/*
 * One blog post (/post/<slug>, /de/post/<slug>). The body HTML is not in the JS bundle: on the
 * server it is read from public/blog/<slug>/body.<locale>.json; in the browser the server-rendered
 * body is reused, or fetched from the same file when the page was opened without a server render.
 */

const COPY = {
  en: {
    back: 'All articles',
    by: 'By',
    minRead: (n: number) => `${n} min read`,
    updated: 'Updated',
    more: 'More articles',
    loading: 'Loading the article…',
    failed: 'This article could not be loaded. Reload the page to try again.',
    ctaTitle: 'Run subscription billing in one place',
    ctaBody: 'Plans, invoices, payments and failed-payment recovery with MYFUNDBOX. Free for up to 25 subscribers.',
    ctaPrimary: 'Start for free',
    ctaSecondary: 'Book a demo',
  },
  de: {
    back: 'Alle Artikel',
    by: 'Von',
    minRead: (n: number) => `${n} Min. Lesezeit`,
    updated: 'Aktualisiert',
    more: 'Weitere Artikel',
    loading: 'Artikel wird geladen…',
    failed: 'Der Artikel konnte nicht geladen werden. Laden Sie die Seite neu.',
    ctaTitle: 'Abo-Abrechnung an einem Ort',
    ctaBody: 'Pläne, Rechnungen, Zahlungen und das Nachfassen fehlgeschlagener Zahlungen mit MYFUNDBOX. Kostenlos für bis zu 25 Abonnenten.',
    ctaPrimary: 'Kostenlos starten',
    ctaSecondary: 'Demo buchen',
  },
} as const;

/** The body already in the page (server render), if it belongs to this post. */
function bodyFromDom(slug: string): string | null {
  if (typeof document === 'undefined') return null;
  const el = document.querySelector<HTMLElement>(`#post-body[data-slug="${CSS.escape(slug)}"]`);
  return el ? el.innerHTML : null;
}

export function BlogPostPage({ page }: { page: PageMetadataEntry }) {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const copy = COPY[locale] ?? COPY.en;
  const slug = page.blog?.kind === 'post' ? page.blog.slug : '';
  const post = findPost(page.locale, slug);

  const [html, setHtml] = useState<string | null>(() => (post ? readBlogBodySync(post.slug, post.locale) ?? bodyFromDom(post.slug) : null));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!post || html !== null) return;
    let cancelled = false;
    fetch(blogBodyUrl(post.slug, post.locale))
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { html: string }) => !cancelled && setHtml(d.html))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [post, html]);

  if (!post) return null;

  const related = sortPosts(BLOG_POSTS.filter((p) => p.locale === post.locale && p.slug !== post.slug && (!post.category || p.category === post.category))).slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumbs={page.breadcrumbs}
        title={post.title}
        meta={
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-ui text-[14px] text-subtle">
            {post.category && <span className="font-semibold text-accent">{categoryLabel(post.category, locale)}</span>}
            <span>
              {copy.by} <span className="text-ink">{authorName(post, locale)}</span>
            </span>
            <time dateTime={post.date}>{formatBlogDate(post.date, locale)}</time>
            <span>{copy.minRead(post.readingMinutes)}</span>
          </p>
        }
      />

      <article className="container-x pb-6 pt-10 md:pt-14">
        <div className="mx-auto max-w-[46rem]">
          {post.image && (
            <img
              src={post.image.src}
              width={post.image.width}
              height={post.image.height}
              alt={post.imageAlt}
              fetchPriority="high"
              decoding="async"
              className="mb-10 h-auto w-full rounded-2xl border border-line"
            />
          )}
          {post.description && <p className="lead mb-8 text-ink">{post.description}</p>}

          {html !== null ? (
            <div id="post-body" data-slug={post.slug} className="blog-prose" dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
          ) : (
            <p className="text-muted" role={failed ? 'alert' : 'status'}>
              {failed ? copy.failed : copy.loading}
            </p>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-ui text-[14px] text-subtle">
            <AppLink href={indexPagePath(locale, 1)} className="inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-hover">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {copy.back}
            </AppLink>
            {post.updated !== post.date && (
              <span>
                {copy.updated} <time dateTime={post.updated}>{formatBlogDate(post.updated, locale)}</time>
              </span>
            )}
          </div>

          <aside className="mt-12 rounded-2xl bg-ink p-7 text-on-ink md:p-9">
            <h2 className="font-display text-[1.5rem] font-semibold tracking-[-0.02em]">{copy.ctaTitle}</h2>
            <p className="mt-3 max-w-[55ch] text-[15px] leading-relaxed opacity-80">{copy.ctaBody}</p>
            <div className="mt-6 flex flex-wrap gap-3 font-ui">
              <a href={APP_LINKS.signUp} className="btn-primary px-5 py-3 text-sm">
                {copy.ctaPrimary}
              </a>
              <AppLink href={localHref('/book-a-demo')} className="rounded-full border border-current/30 px-5 py-3 text-sm hover:bg-white/10">
                {copy.ctaSecondary}
              </AppLink>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="container-x pb-20 pt-10">
          <h2 id="related-heading" className="font-display text-[1.75rem] font-semibold tracking-[-0.02em] text-ink">
            {copy.more}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
