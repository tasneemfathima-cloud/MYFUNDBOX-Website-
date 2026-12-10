import React from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck, Banknote, Check, FileCheck2, Landmark, Lock, Minus, ServerCog, ShieldCheck } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useLocalHref } from '../utils/navLinks';
import { AppLink, FAQSection, PageHero } from '../components/ReusableBlocks';
import { Reveal } from '../components/motion';
import { QuoteToCashTimeline, SupportChip } from '../components/QuoteToCash';
import type { PageMetadataEntry } from '../data/pagesRegistry';
import { APP_LINKS } from '../data/siteConfig';
import { CONFIRMED_INTEGRATIONS, INTEGRATION_CATEGORY_LABELS, liveIntegrationUrl, type LiveIntegrationSlug } from '../data/liveSite';
import {
  ACCOUNTING_COPY,
  ACCOUNTING_SLUGS,
  CLOUD_COPY,
  CLOUD_PROVIDERS,
  DATEV_ANCHOR,
  DATEV_COPY,
  GATEWAYS_COPY,
  GATEWAY_ASSURANCES,
  SHOW_BAFIN_REFERENCE,
  type GatewayAssurance,
  INTEGRATION_READING,
  INTEGRATION_READING_DE,
  PAYMENT_METHODS,
  PUBLISHED_GATEWAYS,
  READING_COPY,
  SHARED_COPY,
  STRATEGIC_PATHS,
  TAX_AUTOMATION_SLUGS,
  TRUST_COPY,
  TRUST_GROUPS,
  type CloudRelationship,
  type TrustGroupKey,
} from '../data/strategicContent';
import { BLOG_POSTS, BLOG_INDEX_PATH, type BlogPost } from '../data/blogPosts';
import { BlogCard } from '../components/blog/BlogCard';

/*
 * Pages added in the Phase 3A addendum (2026-11-27): Quote-to-Cash, payment gateways,
 * accounting & DATEV, cloud ecosystem, and trust & compliance (/security, rebuilt).
 * SEO metadata, AEO summary and FAQs come from pagesRegistry.ts; page bodies from
 * strategicContent.ts. No author line: the registry authors are still placeholders.
 */

export const STRATEGIC_PAGE_PATHS: readonly string[] = Object.values(STRATEGIC_PATHS);

const ASSURANCE_ICONS: Record<GatewayAssurance['key'], React.ComponentType<{ className?: string }>> = {
  escrow: Banknote,
  einvoice: FileCheck2,
  gdpr: Lock,
};

const LOGO_PLATE = 'flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-[#ddd3c5]';

function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <Reveal className="max-w-3xl">
      <h2 id={id} className="display-md text-ink">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  );
}

function PartnerCard({
  name,
  logoSrc,
  role,
  href,
  linkLabel,
  fallback,
  index,
}: {
  name: string;
  logoSrc?: string;
  role: string;
  href?: string;
  linkLabel: string;
  fallback: string;
  index: number;
}) {
  const body = (
    <>
      <span className="flex items-start justify-between gap-3">
        <span className={LOGO_PLATE}>
          {logoSrc ? (
            <img src={logoSrc} alt="" width={128} height={128} loading="lazy" decoding="async" className="h-full w-full object-contain" />
          ) : (
            <span className="font-display text-[11px] font-bold tracking-tight text-[#14110f]">{name}</span>
          )}
        </span>
        {href && <ArrowUpRight className="h-4 w-4 text-subtle transition-colors group-hover/card:text-accent" aria-hidden="true" />}
      </span>
      <span className="mt-4 block font-display text-base font-semibold tracking-[-0.015em] text-ink">{name}</span>
      <span className="mt-0.5 block text-[13.5px] text-muted">{role}</span>
      <span className={`mt-4 block font-ui text-[12px] font-medium ${href ? 'text-accent' : 'text-subtle'}`}>{href ? linkLabel : fallback}</span>
    </>
  );
  return (
    <Reveal as="li" index={index % 4}>
      {href ? (
        <a href={href} className="group/card card card-interactive flex h-full flex-col p-5">
          {body}
        </a>
      ) : (
        <div className="card flex h-full flex-col p-5">{body}</div>
      )}
    </Reveal>
  );
}

function ClosingCta() {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const copy = SHARED_COPY[locale];
  return (
    <section aria-labelledby="page-cta-heading" className="dark relative overflow-hidden rounded-3xl bg-midnight-strong p-8 text-ink md:p-12">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-50" aria-hidden="true" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 id="page-cta-heading" className="font-display text-2xl font-bold tracking-[-0.03em] text-white md:text-3xl">
            {copy.ctaHeading}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#cfc5b7]">{copy.ctaBody}</p>
        </div>
        <div className="flex flex-wrap gap-3 font-ui">
          <a href={APP_LINKS.signUp} className="btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm">
            {copy.getStarted}
          </a>
          <AppLink href={localHref('/book-a-demo')} className="btn-secondary px-5 py-3 text-sm">
            {copy.bookDemo}
          </AppLink>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Bodies --------------------------------- */

function PaymentGatewaysBody() {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const copy = GATEWAYS_COPY[locale];
  const assurances = GATEWAY_ASSURANCES[locale];
  return (
    <>
      <section aria-label={assurances.label}>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {assurances.items.map((a, i) => {
            const Icon = ASSURANCE_ICONS[a.key];
            return (
              <Reveal as="li" key={a.key} index={i} className="card flex gap-4 p-6">
                <span className="icon-tile shrink-0" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <h2 className="font-display text-[17px] font-semibold tracking-[-0.015em] text-ink">
                    {a.title}
                    {a.key === 'escrow' && SHOW_BAFIN_REFERENCE && <> {assurances.bafin}</>}
                  </h2>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{a.body}</p>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="gateways-heading">
        <SectionHeading id="gateways-heading" title={copy.listHeading} intro={copy.listIntro} />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PUBLISHED_GATEWAYS.map((g, i) => (
            <PartnerCard
              key={g.name}
              index={i}
              name={g.name}
              logoSrc={g.logoSrc}
              role={g.role[locale]}
              href={g.slug ? liveIntegrationUrl(g.slug, locale) : undefined}
              linkLabel={copy.pageLink}
              fallback={copy.noPage}
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby="methods-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Reveal className="card p-6 md:p-8">
          <h2 id="methods-heading" className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
            {copy.methodsHeading}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{copy.methodsIntro}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {PAYMENT_METHODS[locale].map((m) => (
              <li key={m} className="rounded-full border border-line bg-soft px-3 py-1 font-ui text-[13px] text-ink">
                {m}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal index={1} className="card card-glow p-6 md:p-8">
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">{copy.multiHeading}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{copy.multiBody}</p>
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="font-display text-base font-semibold text-ink">{copy.otherHeading}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">{copy.otherBody}</p>
            <AppLink href={localHref('/contact')} className="link-arrow mt-4 inline-flex font-ui text-sm">
              {copy.otherCta}
            </AppLink>
          </div>
        </Reveal>
      </section>
      <p className="-mt-8 max-w-3xl font-ui text-[12px] leading-relaxed text-subtle">{copy.note}</p>
    </>
  );
}

function IntegrationGrid({ slugs, linkLabel }: { slugs: LiveIntegrationSlug[]; linkLabel: string }) {
  const { locale } = useRouter();
  const labels = INTEGRATION_CATEGORY_LABELS[locale];
  return (
    <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {slugs.map((slug, i) => {
        const item = CONFIRMED_INTEGRATIONS.find((c) => c.slug === slug)!;
        return (
          <PartnerCard
            key={slug}
            index={i}
            name={item.name}
            logoSrc={item.logoSrc}
            role={labels[item.category]}
            href={liveIntegrationUrl(slug, locale)}
            linkLabel={linkLabel}
            fallback=""
          />
        );
      })}
    </ul>
  );
}

function AccountingBody() {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const copy = ACCOUNTING_COPY[locale];
  const datev = DATEV_COPY[locale];
  return (
    <>
      <section aria-labelledby="accounting-heading">
        <SectionHeading id="accounting-heading" title={copy.listHeading} intro={copy.listIntro} />
        <IntegrationGrid slugs={ACCOUNTING_SLUGS} linkLabel={copy.pageLink} />
      </section>

      {/* DATEV: dedicated section (no formats, methods or data scope until evidence is provided) */}
      <section id={DATEV_ANCHOR} aria-labelledby="datev-heading" className="scroll-mt-24 overflow-hidden rounded-3xl border border-line bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="p-6 md:p-10 lg:col-span-7">
            <p className="eyebrow">{datev.eyebrow}</p>
            <h2 id="datev-heading" className="display-md mt-3 text-ink">
              {datev.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{datev.body}</p>

            <h3 className="mt-8 font-ui text-xs font-semibold text-subtle">{datev.valueHeading}</h3>
            <ul className="mt-4 space-y-4">
              {datev.values.map((v) => (
                <li key={v.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent" aria-hidden="true">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{v.title}</span>
                    <span className="mt-0.5 block text-[14.5px] leading-relaxed text-muted">{v.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-line bg-soft p-6 md:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
            <h3 className="font-ui text-xs font-semibold text-subtle">{datev.workflowHeading}</h3>
            <ol className="mt-5 space-y-3">
              {datev.workflow.map((w, i) => (
                <li key={w.title} className={`card p-4 ${w.support === 'yourTools' ? 'border-dashed' : ''}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-ui text-[11px] font-semibold text-subtle">0{i + 1}</span>
                    <SupportChip support={w.support} tone="light" />
                  </div>
                  <p className="mt-2 font-semibold text-ink">{w.title}</p>
                  <p className="mt-0.5 text-[13.5px] text-muted">{w.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
              <p className="font-semibold text-ink">{datev.detailHeading}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{datev.detailBody}</p>
              <AppLink href={localHref('/book-a-demo')} className="link-arrow mt-3 inline-flex font-ui text-sm">
                {datev.detailCta}
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="tax-heading">
        <SectionHeading id="tax-heading" title={copy.taxHeading} />
        <IntegrationGrid slugs={TAX_AUTOMATION_SLUGS} linkLabel={copy.pageLink} />
        <p className="mt-6 font-ui text-[12px] text-subtle">{copy.note}</p>
      </section>
    </>
  );
}

const RELATIONSHIPS: CloudRelationship[] = ['hosting', 'marketplace', 'technical', 'partnership'];

function CloudBody() {
  const { locale } = useRouter();
  const copy = CLOUD_COPY[locale];
  return (
    <>
      <section aria-labelledby="cloud-providers-heading" className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <h2 id="cloud-providers-heading" className="sr-only">
          {copy.eyebrow}
        </h2>
        {CLOUD_PROVIDERS.map((p, i) => (
          <Reveal key={p.name} index={i} className="card card-glow flex flex-col p-6 md:p-8">
            <div className="flex items-center gap-4">
              <span className={LOGO_PLATE}>
                <img src={p.logoSrc} alt="" width={128} height={128} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">{p.name}</h3>
                <p className="font-ui text-[13px] font-medium text-accent">{p.summary[locale]}</p>
              </div>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{p.detail[locale]}</p>
          </Reveal>
        ))}
      </section>

      <section aria-labelledby="cloud-matrix-heading">
        <SectionHeading id="cloud-matrix-heading" title={copy.matrixHeading} intro={copy.matrixIntro} />
        <div className="card mt-8 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-soft">
                <th scope="col" className="px-5 py-4 font-semibold text-ink">
                  {copy.provider}
                </th>
                {RELATIONSHIPS.map((r) => (
                  <th key={r} scope="col" className="px-5 py-4 align-top font-semibold text-ink">
                    {copy.columns[r].label}
                    <span className="mt-1 block text-[12px] font-normal leading-snug text-subtle">{copy.columns[r].meaning}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {CLOUD_PROVIDERS.map((p) => (
                <tr key={p.name}>
                  <th scope="row" className="px-5 py-4 font-semibold text-ink">
                    {p.name}
                  </th>
                  {RELATIONSHIPS.map((r) => (
                    <td key={r} className="px-5 py-4">
                      {p.relationships.includes(r) ? (
                        <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet text-white" aria-hidden="true">
                            <Check className="h-3 w-3" />
                          </span>
                          {copy.yes}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-subtle">
                          <Minus className="h-4 w-4" aria-hidden="true" />
                          {copy.notClaimed}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 font-ui text-[12px] text-subtle">{copy.legend}</p>
      </section>

      <Reveal as="section" className="card flex flex-col gap-4 p-6 md:flex-row md:items-center md:p-8" aria-labelledby="cloud-data-heading">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent" aria-hidden="true">
          <ServerCog className="h-6 w-6" />
        </span>
        <div>
          <h2 id="cloud-data-heading" className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
            {copy.dataHeading}
          </h2>
          <p className="mt-1 text-[15px] text-muted">{copy.dataBody}</p>
        </div>
      </Reveal>
    </>
  );
}

const TRUST_ICONS: Record<TrustGroupKey, typeof ShieldCheck> = {
  certifications: BadgeCheck,
  practices: FileCheck2,
  security: ShieldCheck,
  technical: Landmark,
};

function TrustBody() {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const copy = TRUST_COPY[locale];
  return (
    <>
      <section aria-labelledby="trust-groups-heading">
        <SectionHeading id="trust-groups-heading" title={copy.groupsHeading} intro={copy.groupsIntro} />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TRUST_GROUPS[locale].map((g, i) => {
            const Icon = TRUST_ICONS[g.key];
            return (
              <Reveal as="article" key={g.key} index={i} className={`card flex flex-col p-6 md:p-8 ${g.key === 'certifications' ? 'border-dashed' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">{g.title}</h3>
                </div>
                <p className="mt-3 text-[14px] text-subtle">{g.intro}</p>
                <ul className="mt-5 space-y-4 border-t border-line pt-5">
                  {g.items.map((it) => (
                    <li key={it.title}>
                      <p className="font-semibold text-ink">{it.title}</p>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{it.body}</p>
                    </li>
                  ))}
                </ul>
                {g.key === 'practices' && (
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-ui text-sm">
                    <AppLink href={localHref('/privacy-policy')} className="link-arrow">
                      {copy.legalPrivacy}
                    </AppLink>
                    <AppLink href={localHref('/dpa')} className="link-arrow">
                      {copy.legalDpa}
                    </AppLink>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <Reveal as="section" aria-labelledby="trust-questions-heading" className="card card-glow flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <h2 id="trust-questions-heading" className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
            {copy.questionsHeading}
          </h2>
          <p className="mt-1.5 text-[15px] text-muted">{copy.questionsBody}</p>
        </div>
        <AppLink href={localHref('/contact')} className="btn-secondary shrink-0 px-5 py-3 font-ui text-sm">
          {copy.questionsCta}
        </AppLink>
      </Reveal>
    </>
  );
}

/* ---------------------------------- Page ---------------------------------- */

/* ----------------------------- Further reading ----------------------------- */

function FurtherReading({ suffix }: { suffix: string }) {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const slugs = INTEGRATION_READING[suffix as keyof typeof INTEGRATION_READING] ?? [];
  const posts = slugs
    .map((slug) => {
      const localSlug = locale === 'de' ? (INTEGRATION_READING_DE[slug] ?? slug) : slug;
      return BLOG_POSTS.find((p) => p.slug === localSlug && p.locale === locale) ?? BLOG_POSTS.find((p) => p.slug === slug && p.locale === 'en');
    })
    .filter((p): p is BlogPost => !!p);
  if (posts.length === 0) return null;
  const copy = READING_COPY[locale];
  const intro = copy.intro + (posts.some((p) => p.locale !== locale) ? copy.englishNote : '');
  return (
    <section aria-labelledby="reading-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading id="reading-heading" title={copy.heading} intro={intro} />
        <a href={localHref(BLOG_INDEX_PATH)} className="link-arrow font-ui text-sm">
          {copy.viewAll}
        </a>
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <BlogCard post={post} locale={locale} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function StrategicPage({ page }: { page: PageMetadataEntry }) {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const shared = SHARED_COPY[locale];
  const suffix = locale === 'de' ? page.path.replace(/^\/de/, '') || '/' : page.path;

  let body: React.ReactNode = null;
  if (suffix === STRATEGIC_PATHS.quoteToCash) body = <QuoteToCashTimeline />;
  else if (suffix === STRATEGIC_PATHS.paymentGateways) body = <PaymentGatewaysBody />;
  else if (suffix === STRATEGIC_PATHS.accounting) body = <AccountingBody />;
  else if (suffix === STRATEGIC_PATHS.cloud) body = <CloudBody />;
  else if (suffix === STRATEGIC_PATHS.trust) body = <TrustBody />;

  return (
    <>
      <PageHero
        breadcrumbs={page.breadcrumbs}
        title={page.h1}
        summary={page.aeoSummary}
        actions={
          <>
            <a href={APP_LINKS.signUp} className="btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm">
              {shared.getStarted}
            </a>
            <AppLink href={localHref('/book-a-demo')} className="btn-secondary px-5 py-3 text-sm">
              {shared.bookDemo}
            </AppLink>
          </>
        }
      />
      <div className="container-x space-y-16 py-14 md:space-y-20 md:py-20">
        {body}
        <FurtherReading suffix={suffix} />
        <FAQSection faqs={page.faqs} heading={shared.faqHeading} intro={shared.faqIntro} />
        <ClosingCta />
      </div>
    </>
  );
}
