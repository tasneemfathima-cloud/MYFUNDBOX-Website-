import React from 'react';
import { BarChart3, ChevronDown, CreditCard, Layers, Receipt, type LucideIcon } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { PROBLEM_COPY, type ProblemKey } from '../data/homepageContent';
import { Reveal } from './motion';
import { BrandMark } from './BrandLogo';

/*
 * Homepage Section 3: "The challenge" (2026-11-30). Customer problems only, no product features,
 * screenshots or illustrations. Centred intro, four problem cards in a 2x2 grid (one column on
 * phones), and the closing line as the bridge into the platform section (#platform).
 * One H2 for the section; an H3 per card. Icons are decorative.
 */

const ICONS: Record<ProblemKey, LucideIcon> = {
  disconnected: Layers,
  failures: CreditCard,
  billing: Receipt,
  visibility: BarChart3,
};

export function ProblemSection({ solutionAnchor }: { solutionAnchor: string }) {
  const { locale } = useRouter();
  const copy = PROBLEM_COPY[locale];

  return (
    <section
      aria-labelledby="problem-heading"
      className="bg-theme-wash relative overflow-hidden pt-20 [--wash-bottom:#f1eefe] [--wash-top:#f0eae0] md:pt-28 dark:bg-canvas"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line" aria-hidden="true" />
      <div className="grid-pattern-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container-x relative">
        {/* Intro */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2
            id="problem-heading"
            className="mt-4 font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#14110f] [text-wrap:balance] md:text-[2.75rem] dark:text-ink"
          >
            {copy.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[#4e463e] md:text-lg dark:text-muted">{copy.body}</p>
        </Reveal>

        {/* Four problem cards: 2x2 from tablet up, one column on phones */}
        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 md:gap-5">
          {copy.items.map((item, i) => {
            const Icon = ICONS[item.key];
            return (
              <Reveal
                as="li"
                key={item.key}
                index={i}
                className="group/card relative overflow-hidden rounded-2xl border border-[#ddd3c5] bg-white p-6 shadow-[0_1px_2px_rgba(20, 17, 15,0.04),0_14px_32px_-22px_rgba(42, 34, 29,0.3)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#9c5530]/30 hover:shadow-[0_1px_2px_rgba(20, 17, 15,0.04),0_26px_48px_-26px_rgba(42, 34, 29,0.42)] md:p-8 dark:border-line dark:bg-surface"
              >
                {/* Faint violet light in the corner, a little stronger on hover (decorative) */}
                <span
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(closest-side,rgba(208, 138, 91,0.12),transparent)] opacity-70 transition-opacity duration-500 group-hover/card:opacity-100"
                  aria-hidden="true"
                />
                <div className="relative flex items-start gap-5">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#9c5530]/15 bg-gradient-to-br from-[#f4e6d6] to-[#f0eae0] text-[#9c5530] transition-transform duration-500 ease-out group-hover/card:scale-105 dark:border-white/10 dark:from-[#2a221d] dark:to-[#1a1840] dark:text-[#d9996b]"
                    aria-hidden="true"
                  >
                    <Icon className="h-[22px] w-[22px]" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-[#14110f] md:text-[1.25rem] dark:text-ink">
                      {item.title}
                    </h3>
                    {/* #61584f: Muted Slate darkened to pass WCAG AA on white */}
                    <p className="mt-2 text-[15px] leading-relaxed text-[#61584f] md:text-base dark:text-muted">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>

        {/* Closing line, and the transition into the platform section */}
        <Reveal className="problem-bridge relative mt-14 flex flex-col items-center md:mt-16">
          <span className="problem-bridge-line h-12 w-px bg-gradient-to-b from-transparent via-[#9c5530]/50 to-[#9c5530]" aria-hidden="true" />
          <a
            href={solutionAnchor}
            className="group/bridge relative inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#9c5530]/25 bg-white py-1.5 pl-1.5 pr-4 text-left font-ui text-[14px] font-medium text-[#14110f] shadow-[0_8px_24px_-12px_rgba(208, 138, 91,0.45)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#9c5530]/50 hover:shadow-[0_12px_30px_-12px_rgba(208, 138, 91,0.6)] md:text-[15px] dark:bg-surface dark:text-ink"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-[#9c5530]/20" aria-hidden="true">
              <BrandMark className="h-[18px] w-[18px]" />
            </span>
            {copy.closing}
            <ChevronDown className="h-4 w-4 shrink-0 text-[#9c5530] transition-transform duration-300 group-hover/bridge:translate-y-0.5 dark:text-[#d9996b]" aria-hidden="true" />
          </a>
          <span className="problem-bridge-line relative h-16 w-px bg-gradient-to-b from-[#d08a5b] via-[#d08a5b]/40 to-transparent md:h-20" aria-hidden="true">
            <span className="problem-bridge-dot absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#d08a5b] shadow-[0_0_10px_2px_rgba(233, 207, 168,0.6)]" />
          </span>
        </Reveal>
      </div>
    </section>
  );
}
