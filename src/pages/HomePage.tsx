import React from 'react';
import { Plus } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useLocalHref } from '../utils/navLinks';
import { HOME_REDESIGN_COPY } from '../data/homeRedesignContent';
import { AppLink } from '../components/ReusableBlocks';
import { CustomerLogoMarquee } from '../components/CustomerLogoMarquee';
import { RevenueTrack } from '../components/home/RevenueTrack';
import { ModelTabs } from '../components/home/ModelTabs';
import { VaultStack, layersFromTrack } from '../components/VaultScene';
import type { PageMetadataEntry } from '../data/pagesRegistry';
import { APP_LINKS } from '../data/siteConfig';
import { LIVE_SITE_ORIGIN } from '../data/liveSite';

/**
 * Homepage, 2026-12-02 redesign ("Ink & Violet"), built from the "MYFUNDBOX homepage redesign"
 * design canvas. Copy and the claim decisions behind it: src/data/homeRedesignContent.ts.
 *
 * Section order:
 *   Hero with the quote-to-revenue track · Customer logos · Business models (tabs) ·
 *   Capabilities · Live in four steps · Integrations · Trust · FAQ · Final CTA · Footer (App).
 * The design's developer / API band is left out until an API reference is published.
 *
 * Backgrounds alternate ink (`dark` class: the subtree switches to the dark token set) and mist:
 *   hero ink · logos mist · models ink · capabilities mist · setup ink · integrations mist ·
 *   trust ink · FAQ mist · CTA violet · footer ink.
 *
 * Phase 3A sections that are no longer rendered (components kept in the repo): HomeHero,
 * ProblemSection, PlatformIntro, CapabilityShowcase, BusinessModels, HowItWorks, QuoteToCashSection,
 * IntegrationsStrip, GlobalPayments, SecuritySection, HomeFAQ, FinalCTA.
 *
 * "Start for free" uses APP_LINKS.signUp, the existing app sign-up flow (unchanged URL).
 * The FAQ renders the registry's FAQs, the same ones used in the page's structured data.
 */

const H2 = 'm-0 font-display font-extrabold leading-[1.04] tracking-[-0.03em] text-ink';
const RULE = 'border-t border-ink';

export function HomePage({ page }: { page: PageMetadataEntry }) {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const copy = HOME_REDESIGN_COPY[locale] ?? HOME_REDESIGN_COPY.en;
  const integrationsIndex = locale === 'de' ? `${LIVE_SITE_ORIGIN}/de/integrations` : `${LIVE_SITE_ORIGIN}/integrations`;

  return (
    <div className="text-[17px] leading-[1.55]">
      {/* Hero */}
      <section aria-labelledby="home-hero-heading" className="dark vault-hero bg-canvas px-0 pb-16 pt-14 md:pt-[72px]">
        <div className="container-x max-w-[77.5rem]">
          <div className="grid grid-cols-1 items-center gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <div className="vault-hero-copy">
            <h1
              id="home-hero-heading"
              className="m-0 font-display text-[clamp(2.5rem,4.6vw,4.25rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink"
            >
              {page.h1}
            </h1>
            <div className="mt-7 max-w-[520px]">
              <p className="mb-6 mt-0 text-[19px] text-muted">{copy.hero.body}</p>
              <div className="flex flex-wrap gap-3">
                <AppLink href={localHref('/book-a-demo')} className="btn-primary px-[22px] py-3.5">
                  {copy.hero.primaryCta}
                </AppLink>
                <a href={APP_LINKS.signUp} className="btn-secondary px-[21px] py-[13px]">
                  {copy.hero.secondaryCta}
                </a>
              </div>
            </div>
            </div>
            <VaultStack layers={layersFromTrack(copy.track.stops)} />
          </div>

          <RevenueTrack copy={copy.track} />
          <p className="mb-0 mt-3 max-w-[680px] text-[13px] text-subtle">{copy.track.note}</p>
        </div>
      </section>

      {/* Customer logos (verified list: src/data/customerLogos.ts) */}
      <CustomerLogoMarquee />

      {/* Business models */}
      <section id="models" aria-labelledby="models-heading" className="dark bg-canvas py-20 md:py-24">
        <div className="container-x max-w-[77.5rem]">
          <h2 id="models-heading" className={`${H2} mb-3 max-w-[760px] text-[clamp(2.125rem,4vw,3.375rem)]`}>
            {copy.models.heading}
          </h2>
          <p className="mb-9 mt-0 max-w-[620px] text-muted">{copy.models.body}</p>
          <div className="vault-reveal"><ModelTabs copy={copy.models} /></div>
        </div>
      </section>

      {/* Capabilities */}
      <section aria-labelledby="capabilities-heading" className="bg-canvas py-20 md:py-24">
        <div className="container-x flex max-w-[77.5rem] flex-wrap gap-x-16 gap-y-10">
          <div className="max-w-[400px] flex-[1_1_320px]">
            <h2 id="capabilities-heading" className={`${H2} mb-3 text-[clamp(2rem,3.4vw,2.875rem)]`}>
              {copy.capabilities.heading}
            </h2>
            <p className="mb-5 mt-0 text-muted">{copy.capabilities.body}</p>
            <AppLink href={localHref('/quote-to-cash')} className="link-arrow">
              {copy.capabilities.link}
            </AppLink>
          </div>
          <dl className="m-0 grid flex-[999_1_560px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-10">
            {copy.capabilities.items.map((item) => (
              <div key={item.title} className={`${RULE} vault-card pb-[26px] pt-[18px]`}>
                <dt className="mb-1.5 text-[19px] font-semibold text-ink">
                  {item.href ? (
                    <AppLink href={localHref(item.href)} className="text-ink underline decoration-1 underline-offset-[3px] hover:text-accent">
                      {item.title}
                    </AppLink>
                  ) : (
                    item.title
                  )}
                </dt>
                <dd className="m-0 text-muted">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Live in four steps */}
      <section aria-labelledby="setup-heading" className="dark bg-canvas py-20 md:py-24">
        <div className="container-x max-w-[77.5rem]">
          <h2 id="setup-heading" className={`${H2} mb-10 text-[clamp(2rem,3.4vw,2.875rem)]`}>
            {copy.setup.heading}
          </h2>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-8 p-0">
            {copy.setup.steps.map((s, i) => (
              <li key={s.title} className="vault-step border-t-[3px] border-violet pt-[18px] dark:border-electric">
                <p className="mb-1 mt-0 font-display text-[40px] font-extrabold leading-none text-violet dark:text-electric" aria-hidden="true">
                  {i + 1}
                </p>
                <h3 className="mb-1.5 mt-2 font-sans text-[19px] font-semibold tracking-normal text-ink">{s.title}</h3>
                <p className="m-0 text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" aria-labelledby="integrations-heading" className="bg-canvas py-20 md:py-24">
        <div className="container-x max-w-[77.5rem]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="integrations-heading" className={`${H2} max-w-[680px] text-[clamp(2rem,3.4vw,2.875rem)]`}>
              {copy.integrations.heading}
            </h2>
            <a href={integrationsIndex} className="link-arrow">
              {copy.integrations.all}
            </a>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-10">
            {copy.integrations.groups.map((g) => (
              <div key={g.title} className={`${RULE} vault-card pb-6 pt-[18px]`}>
                <h3 className="mb-2 mt-0 font-sans text-[17px] font-semibold tracking-normal text-ink">
                  {g.href ? (
                    <AppLink href={localHref(g.href)} className="text-ink underline decoration-1 underline-offset-[3px] hover:text-accent">
                      {g.title}
                    </AppLink>
                  ) : (
                    g.title
                  )}
                </h3>
                <p className="m-0 text-muted">{g.body}</p>
              </div>
            ))}
          </div>
          <p className="mb-0 mt-4 max-w-[680px] text-[13px] text-subtle">{copy.integrations.note}</p>
        </div>
      </section>

      {/* Trust */}
      <section aria-labelledby="trust-heading" className="dark bg-canvas py-20 md:py-24">
        <div className="container-x flex max-w-[77.5rem] flex-wrap gap-x-16 gap-y-10">
          <div className="max-w-[400px] flex-[1_1_320px]">
            <h2 id="trust-heading" className={`${H2} mb-3 text-[clamp(2rem,3.4vw,2.875rem)]`}>
              {copy.trust.heading}
            </h2>
            <p className="mb-5 mt-0 text-muted">{copy.trust.body}</p>
            <AppLink href={localHref('/security')} className="link-arrow">
              {copy.trust.link}
            </AppLink>
          </div>
          <ul className="m-0 grid flex-[999_1_560px] list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-10 p-0">
            {copy.trust.items.map((t) => (
              <li key={t.title} className={`${RULE} vault-card pb-6 pt-[18px]`}>
                <h3 className="mb-1.5 mt-0 font-sans text-[17px] font-semibold tracking-normal text-ink">{t.title}</h3>
                <p className="m-0 text-muted">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ: the registry FAQs (also in the page's structured data and .md export) */}
      <section aria-labelledby="faq-heading" className="bg-canvas py-20 md:py-24">
        <div className="container-x max-w-[53.75rem]">
          <h2 id="faq-heading" className={`${H2} mb-6 text-[clamp(1.875rem,3vw,2.5rem)]`}>
            {copy.faq.heading}
          </h2>
          {page.faqs.map((f, i) => (
            <details key={f.question} className={`group vault-faq ${RULE} py-[18px] ${i === page.faqs.length - 1 ? 'border-b' : ''}`}>
              <summary className="flex min-h-7 cursor-pointer list-none justify-between gap-4 text-[18px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.question}
                <Plus className="h-6 w-6 shrink-0 text-violet transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none dark:text-electric" aria-hidden="true" />
              </summary>
              <p className="mb-0 mt-3 max-w-[680px] text-muted">{f.answer}</p>
            </details>
          ))}
          <p className="mb-0 mt-[18px] text-muted">
            {copy.faq.more}{' '}
            <AppLink href={localHref('/contact')} className="font-semibold text-accent underline underline-offset-[3px]">
              {copy.faq.ask}
            </AppLink>
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className="vault-cta bg-violet py-20 text-white md:py-[88px]">
        <div className="container-x flex max-w-[77.5rem] flex-wrap items-end justify-between gap-8">
          <div className="max-w-[720px]">
            <h2 id="final-cta-heading" className="mb-3.5 mt-0 font-display text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-none tracking-[-0.035em] text-white">
              {copy.cta.heading}
            </h2>
            <p className="m-0 text-[18px] text-[#f4e6d6]">
              {copy.cta.body}{' '}
              <AppLink href={localHref('/pricing')} className="font-semibold text-white underline underline-offset-[3px]">
                {copy.cta.pricingLink}
              </AppLink>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <AppLink href={localHref('/book-a-demo')} className="btn-light px-[22px] py-3.5">
              {copy.cta.primary}
            </AppLink>
            <a href={APP_LINKS.signUp} className="btn-ghost px-[21px] py-[13px]">
              {copy.cta.secondary}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
