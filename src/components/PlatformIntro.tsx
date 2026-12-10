import React from 'react';
import { ArrowRight, Blocks, ChartLine, ReceiptText, RefreshCw, Repeat, Waypoints, type LucideIcon } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { PLATFORM_COPY, type PlatformAreaKey as PlatformKey } from '../data/homepageContent';
import { STRATEGIC_PATHS } from '../data/strategicContent';
import { liveIntegrationUrl } from '../data/liveSite';
import { useLocalHref, isExternalHref } from '../utils/navLinks';
import { BrandMark } from './BrandLogo';
import { AppLink } from './ReusableBlocks';
import { Reveal } from './motion';

/*
 * Homepage Section 4: platform overview (2026-11-30). Six capability areas, kept short: the
 * detailed feature sections follow further down.
 *
 * Layout: centred intro; a small MYFUNDBOX "core" with a connector rail branching into a 3-column
 * grid (rail on desktop only); six numbered cards (3 / 2 / 1 columns); closing statement.
 *
 * Links only where a real page with current content exists (verified 2026-11-30):
 * subscriptions → /subscription-management, billing → /recurring-billing, orchestration →
 * /integrations/payment-gateways, integrations → the live myfundbox.com integrations index.
 * No link for Smart Dunning (no page) or Revenue Reporting (/product/revenue-reporting still
 * carries the retired revenue-recognition copy). Add them when those pages/sections exist.
 */

const ICONS: Record<PlatformKey, LucideIcon> = {
  subscriptions: Repeat,
  billing: ReceiptText,
  orchestration: Waypoints,
  dunning: RefreshCw,
  reporting: ChartLine,
  integrations: Blocks,
};

function hrefFor(key: PlatformKey, locale: 'en' | 'de', localHref: (p: string) => string): string | null {
  switch (key) {
    case 'subscriptions':
      return localHref('/subscription-management');
    case 'billing':
      return localHref('/recurring-billing');
    case 'orchestration':
      return localHref(STRATEGIC_PATHS.paymentGateways);
    case 'integrations':
      return liveIntegrationUrl(null, locale);
    default:
      return null;
  }
}

export function PlatformIntro({ id, className = '' }: { id?: string; className?: string }) {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const copy = PLATFORM_COPY[locale];

  return (
    <section
      id={id}
      aria-labelledby="platform-intro-heading"
      className={`dark relative scroll-mt-16 overflow-hidden text-ink ${className}`}
      style={{
        background:
          'radial-gradient(55% 45% at 50% 30%, rgba(208, 138, 91,0.2) 0%, transparent 70%), radial-gradient(40% 40% at 90% 95%, rgba(233, 207, 168,0.08) 0%, transparent 70%), linear-gradient(180deg, #14110f 0%, #17163f 55%, #1d1b4d 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-50" aria-hidden="true" />

      <div className="container-x relative py-20 md:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2
            id="platform-intro-heading"
            className="mt-4 font-display text-[2rem] font-bold leading-[1.08] tracking-[-0.035em] text-white [text-wrap:balance] md:text-[3rem]"
          >
            {copy.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[#cfc5b7] md:text-lg">{copy.body}</p>
        </Reveal>

        <div className="relative mx-auto mt-12 max-w-6xl md:mt-14">
          {/* Platform core (decorative): the MYFUNDBOX mark the six areas connect to */}
          <Reveal index={1} className="flex justify-center" aria-hidden="true">
            <span className="relative inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#1b1a4a]/90 py-1.5 pl-1.5 pr-4 shadow-[0_0_0_1px_rgba(208, 138, 91,0.25),0_14px_36px_-14px_rgba(208, 138, 91,0.8)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
                <BrandMark className="h-5 w-5" />
              </span>
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ebd5b3]">{copy.coreLabel}</span>
            </span>
          </Reveal>

          {/* Connector rail into the three columns (desktop). Column centres = 1/6, 1/2, 5/6 of the
              grid, corrected for the 1.25rem gaps. Draws in once (steps-track styles). */}
          <Reveal className="steps-track relative hidden h-12 lg:block" aria-hidden="true">
            <span className="absolute left-1/2 top-0 h-6 w-px -translate-x-1/2 bg-gradient-to-b from-[#b8703f]/80 to-[#b8703f]/50" />
            <span className="steps-line-h absolute left-[calc(100%/6_-_0.4167rem)] right-[calc(100%/6_-_0.4167rem)] top-6 h-px bg-gradient-to-r from-[#d08a5b]/60 via-[#b8703f]/70 to-[#d08a5b]/60" />
            {['left-[calc(100%/6_-_0.4167rem)]', 'left-1/2', 'left-[calc(500%/6_+_0.4167rem)]'].map((pos) => (
              <span key={pos} className={`absolute top-6 h-6 w-px -translate-x-1/2 bg-gradient-to-b from-[#b8703f]/60 to-[#d08a5b]/70 ${pos}`}>
                <span className="absolute -bottom-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#d08a5b] shadow-[0_0_8px_2px_rgba(233, 207, 168,0.55)]" />
              </span>
            ))}
          </Reveal>

          {/* Six capability areas */}
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-0 lg:grid-cols-3 lg:gap-5">
            {copy.modules.map((m, i) => {
              const Icon = ICONS[m.key];
              const href = hrefFor(m.key, locale, localHref);
              const linkClass =
                'mt-5 inline-flex items-center gap-1.5 font-ui text-[13.5px] font-medium text-[#ebd5b3] transition-colors hover:text-white focus-visible:text-white';
              const linkBody = (
                <>
                  {copy.learnMore}
                  <span className="sr-only">: {m.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cap:translate-x-0.5" aria-hidden="true" />
                </>
              );
              return (
                <Reveal
                  as="li"
                  key={m.key}
                  index={i % 3}
                  className="group/cap relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#12100e]/80 p-6 shadow-[0_1px_0_rgba(255,255,255,0.04)_inset,0_20px_40px_-28px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#b8703f]/45 hover:shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_24px_48px_-24px_rgba(208, 138, 91,0.55)] md:p-7"
                >
                  {/* Top hairline that lights up on hover (decorative) */}
                  <span
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#b8703f]/0 to-transparent transition-colors duration-500 group-hover/cap:via-[#b8703f]/80"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#d9996b] transition-[background,color,border-color] duration-300 group-hover/cap:border-transparent group-hover/cap:bg-[image:var(--grad-button)] group-hover/cap:text-white"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-ui text-[12px] font-medium tabular-nums tracking-[0.08em] text-[#8a8fb0]" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.125rem] font-semibold tracking-[-0.015em] text-white">{m.title}</h3>
                  <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-[#cfc5b7]">{m.body}</p>
                  {href &&
                    (isExternalHref(href) ? (
                      <a href={href} className={linkClass}>
                        {linkBody}
                      </a>
                    ) : (
                      <AppLink href={href} className={linkClass}>
                        {linkBody}
                      </AppLink>
                    ))}
                </Reveal>
              );
            })}
          </ul>
        </div>

        {/* Closing statement */}
        <Reveal className="mx-auto mt-14 flex max-w-2xl flex-col items-center text-center md:mt-16">
          <span className="h-px w-16 bg-gradient-to-r from-transparent via-[#b8703f] to-transparent" aria-hidden="true" />
          <p className="mt-6 font-display text-[1.125rem] font-medium leading-snug tracking-[-0.015em] text-[#e4e1ff] [text-wrap:balance] md:text-[1.375rem]">
            {copy.closing}
          </p>
        </Reveal>
      </div>

      <div className="hairline-top absolute inset-x-0 bottom-0" aria-hidden="true" />
    </section>
  );
}
