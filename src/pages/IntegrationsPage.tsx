import React, { useMemo, useState } from 'react';
import { ArrowRight, Code2, Search } from 'lucide-react';
import type { PageMetadataEntry } from '../data/pagesRegistry';
import { useRouter } from '../context/RouterContext';
import { useLocalHref } from '../utils/navLinks';
import { AppLink, FAQSection, PageHero } from '../components/ReusableBlocks';
import { DIRECTORY_CATEGORIES, DIRECTORY_COPY, DIRECTORY_ITEMS, type DirectoryItem } from '../data/integrationsDirectory';

/** /integrations and /de/integrations: every integration, grouped by category, with a name filter. */
export function IntegrationsPage({ page }: { page: PageMetadataEntry }) {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const copy = DIRECTORY_COPY[locale];
  const [query, setQuery] = useState('');

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIRECTORY_CATEGORIES.map((c) => ({
      ...c,
      items: DIRECTORY_ITEMS.filter(
        (i) => i.category === c.key && (!q || i.name.toLowerCase().includes(q) || i.role[locale].toLowerCase().includes(q))
      ),
    })).filter((g) => g.items.length > 0);
  }, [query, locale]);

  return (
    <>
      <PageHero breadcrumbs={page.breadcrumbs} title={page.h1} summary={page.aeoSummary} />

      <div className="container-x py-12 md:py-16 space-y-14">
        {/* Category links + search */}
        <div className="space-y-5">
          <nav aria-label={copy.jump} className="flex flex-wrap gap-2">
            {DIRECTORY_CATEGORIES.map((c) => (
              <a
                key={c.key}
                href={`#${c.key}`}
                className="rounded-full border border-line bg-surface px-4 py-2 font-ui text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                {c.title[locale]}
              </a>
            ))}
          </nav>
          <label className="relative block max-w-md">
            <span className="sr-only">{copy.search}</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" aria-hidden="true" />
            <input
              id="integrations-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full rounded-xl border border-line-strong bg-surface py-3 pl-10 pr-4 text-base text-ink"
            />
          </label>
        </div>

        {groups.length === 0 && <p className="text-muted">{copy.noResults}</p>}

        {groups.map((g) => (
          <section key={g.key} id={g.key} aria-labelledby={`${g.key}-heading`} className="scroll-mt-28 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
              <div className="max-w-2xl">
                <h2 id={`${g.key}-heading`} className="display-md text-ink">
                  {g.title[locale]}
                </h2>
                <p className="mt-2 text-muted">{g.intro[locale]}</p>
              </div>
              <div className="flex items-center gap-4 font-ui text-sm">
                <span className="text-subtle">{copy.count(g.items.length)}</span>
                {g.href && (
                  <AppLink href={localHref(g.href)} className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
                    {copy.viewCategory} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </AppLink>
                )}
              </div>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {g.items.map((item) => (
                <li key={item.name}>
                  <IntegrationCard item={item} locale={locale} comingSoon={copy.comingSoon} href={item.href && localHref(item.href)} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        {/* API + missing tool */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="card p-6 md:p-8">
            <Code2 className="h-6 w-6 text-accent" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-display font-bold text-ink">{copy.apiTitle}</h2>
            <p className="mt-2 text-muted">{copy.apiBody}</p>
            <AppLink href={localHref('/developers')} className="mt-4 inline-flex items-center gap-1 font-ui text-sm font-semibold text-accent hover:underline">
              {copy.apiCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>
          <div className="card p-6 md:p-8">
            <h2 className="text-xl font-display font-bold text-ink">{copy.missingTitle}</h2>
            <p className="mt-2 text-muted">{copy.missingBody}</p>
            <AppLink href={localHref('/book-a-demo')} className="btn-primary mt-5 inline-flex px-5 py-3 text-sm">
              {copy.missingCta}
            </AppLink>
          </div>
        </div>

        <p className="text-sm text-subtle">{copy.note}</p>

        <FAQSection faqs={page.faqs} />
      </div>
    </>
  );
}

function IntegrationCard({
  item,
  locale,
  comingSoon,
  href,
}: {
  item: DirectoryItem;
  locale: 'en' | 'de';
  comingSoon: string;
  href?: string;
}) {
  const body = (
    <>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-[#ddd3c5]">
        {item.logoSrc ? (
          <img src={item.logoSrc} alt="" width={40} height={40} loading="lazy" decoding="async" className="h-full w-full object-contain" />
        ) : (
          <span className="font-display text-base font-bold text-[#14110f]" aria-hidden="true">
            {item.name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2)}
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-ink">{item.name}</span>
          {item.comingSoon && (
            <span className="rounded-full bg-accent-soft px-2 py-0.5 font-ui text-xs font-semibold text-accent">{comingSoon}</span>
          )}
        </span>
        <span className="mt-0.5 block text-sm text-muted">{item.role[locale]}</span>
      </span>
      {href && <ArrowRight className="h-4 w-4 shrink-0 text-subtle" aria-hidden="true" />}
    </>
  );
  const cls = 'flex h-full items-center gap-3 rounded-xl border border-line bg-surface p-4';
  return href ? (
    <AppLink href={href} className={`${cls} transition-colors hover:border-ink`}>
      {body}
    </AppLink>
  ) : (
    <div className={cls}>{body}</div>
  );
}
