import React from 'react';
import { ArrowRight, Building2, Plug, Sparkles, Workflow } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useLocalHref } from '../utils/navLinks';
import { AppLink } from './ReusableBlocks';
import { Reveal } from './motion';
import {
  QTC_COPY,
  QTC_STAGES,
  STRATEGIC_PATHS,
  SUPPORT_LABELS,
  type StageSupport,
} from '../data/strategicContent';

/*
 * Quote-to-Cash flow (Phase 3A addendum, 2026-11-27).
 * Every stage carries a "where it happens" chip, so the flow never implies that MYFUNDBOX
 * automates all eight steps natively. Copy and evidence notes: src/data/strategicContent.ts.
 */

const SUPPORT_ORDER: StageSupport[] = ['native', 'nativeWithProvider', 'integration', 'yourTools'];

const SUPPORT_ICON: Record<StageSupport, typeof Sparkles> = {
  native: Sparkles,
  nativeWithProvider: Workflow,
  integration: Plug,
  yourTools: Building2,
};

/** Chip styles per support type, for dark and light surfaces. */
const CHIP: Record<StageSupport, { dark: string; light: string; dot: string }> = {
  native: {
    dark: 'border-[#7b63f0]/40 bg-[#5b3fe0]/20 text-[#d9d0ff]',
    light: 'border-[#5b3fe0]/25 bg-[#ece8ff] text-[#4a33c4]',
    dot: 'bg-[image:var(--grad-button)]',
  },
  nativeWithProvider: {
    dark: 'border-[#7fa8ff]/35 bg-[#4a2fd0]/15 text-[#d3e0ff]',
    light: 'border-[#4a2fd0]/25 bg-[#e6eeff] text-[#2b4fb8]',
    dot: 'bg-gradient-to-r from-[#5b3fe0] to-[#a99bff]',
  },
  integration: {
    dark: 'border-[#a99bff]/35 bg-[#a99bff]/12 text-[#c9f6fc]',
    light: 'border-[#14a3b8]/25 bg-[#e3f8fb] text-[#0d7484]',
    dot: 'bg-[#a99bff]',
  },
  yourTools: {
    dark: 'border-dashed border-white/25 bg-white/[0.03] text-[#c9c5dc]',
    light: 'border-dashed border-[#c9cbd8] bg-white text-[#555a73]',
    dot: 'border border-[#a8a3c2] bg-transparent',
  },
};

export function SupportChip({ support, tone, short = false }: { support: StageSupport; tone: 'dark' | 'light'; short?: boolean }) {
  const { locale } = useRouter();
  const Icon = SUPPORT_ICON[support];
  const labels = SUPPORT_LABELS[locale][support];
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 font-ui text-[11px] font-medium ${CHIP[support][tone]}`}
      title={short ? labels.legend : undefined}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      {short ? (
        <>
          <span aria-hidden="true">{labels.short}</span>
          <span className="sr-only">{labels.label}</span>
        </>
      ) : (
        labels.label
      )}
    </span>
  );
}

export function SupportLegend({ tone, title }: { tone: 'dark' | 'light'; title: string }) {
  const { locale } = useRouter();
  return (
    <div>
      <p className={`font-ui text-[11px] font-semibold uppercase tracking-[0.08em] ${tone === 'dark' ? 'text-[#a8a3c2]' : 'text-subtle'}`}>{title}</p>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2.5">
        {SUPPORT_ORDER.map((s) => (
          <li key={s} className={`flex items-center gap-2 text-[13px] ${tone === 'dark' ? 'text-[#c9c5dc]' : 'text-muted'}`}>
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${CHIP[s].dot}`} aria-hidden="true" />
            {SUPPORT_LABELS[locale][s].legend}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------ Homepage band ------------------------------ */

export function QuoteToCashSection() {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const copy = QTC_COPY[locale];
  const stages = QTC_STAGES[locale];

  return (
    <section
      aria-labelledby="qtc-heading"
      className="dark relative overflow-hidden text-ink"
      style={{
        background:
          'radial-gradient(45% 60% at 85% 10%, rgba(169, 155, 255,0.10) 0%, transparent 70%), radial-gradient(50% 60% at 10% 90%, rgba(91, 63, 224,0.22) 0%, transparent 70%), linear-gradient(180deg, #0c0e22 0%, #111433 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" aria-hidden="true" />
      <div className="hairline-top absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="container-x relative py-20 md:py-24">
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2
              id="qtc-heading"
              className="mt-4 max-w-3xl font-display text-[1.875rem] font-bold leading-[1.1] tracking-[-0.035em] text-white [text-wrap:balance] md:text-[2.5rem]"
            >
              {copy.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[#c9c5dc]">{copy.body}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <AppLink href={localHref(STRATEGIC_PATHS.quoteToCash)} className="btn-light inline-flex items-center gap-2 px-5 py-3 font-ui text-sm">
              {copy.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>
        </Reveal>

        {/* The flow: 8 steps. 2 columns on phones, 4 on tablets, 8 on wide screens. */}
        <ol className="relative mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-8">
          {/* Connector rail behind the cards (wide screens only) */}
          <span
            className="pointer-events-none absolute inset-x-6 top-[1.6rem] hidden h-px bg-gradient-to-r from-white/10 via-[#7b63f0]/60 to-[#a99bff]/50 xl:block"
            aria-hidden="true"
          />
          {stages.map((s, i) => (
            <Reveal
              as="li"
              key={s.key}
              index={i}
              className={`relative flex flex-col rounded-2xl border p-4 backdrop-blur-sm transition-colors duration-300 ${
                s.support === 'yourTools'
                  ? 'border-dashed border-white/15 bg-white/[0.02]'
                  : 'border-white/[0.09] bg-[#151a3d]/80 hover:border-[#7b63f0]/45'
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full font-ui text-[11px] font-semibold ${
                    s.support === 'yourTools' ? 'border border-white/25 text-[#c9c5dc]' : 'bg-[image:var(--grad-button)] text-white'
                  }`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className={`h-2 w-2 rounded-full ${CHIP[s.support].dot}`} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug tracking-[-0.015em] text-white">{s.title}</h3>
              <p className="mt-1 flex-1 text-[12.5px] leading-snug text-[#a8a3c2]">{s.short}</p>
              <span className="mt-3">
                <SupportChip support={s.support} tone="dark" short />
              </span>
            </Reveal>
          ))}
        </ol>

        <Reveal index={2} className="mt-10 flex flex-col gap-6 border-t border-white/[0.08] pt-6 lg:flex-row lg:items-start lg:justify-between">
          <SupportLegend tone="dark" title={copy.legendTitle} />
          <p className="max-w-sm font-ui text-[12px] leading-relaxed text-[#a8a3c2]">{copy.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ Page timeline ------------------------------ */

export function QuoteToCashTimeline() {
  const { locale } = useRouter();
  const copy = QTC_COPY[locale];
  const stages = QTC_STAGES[locale];

  return (
    <section aria-labelledby="qtc-flow-heading">
      <Reveal className="max-w-3xl">
        <h2 id="qtc-flow-heading" className="display-md text-ink">
          {copy.pageFlowHeading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted">{copy.pageFlowIntro}</p>
      </Reveal>

      <div className="card mt-8 p-5 md:p-6">
        <SupportLegend tone="light" title={copy.legendTitle} />
      </div>

      <ol className="relative mt-10 space-y-4 before:absolute before:bottom-6 before:left-[1.1rem] before:top-6 before:w-px before:bg-gradient-to-b before:from-[#5b3fe0]/50 before:via-[#5b3fe0]/25 before:to-[#a99bff]/40 md:before:left-[1.35rem]">
        {stages.map((s, i) => (
          <Reveal as="li" key={s.key} index={i % 4} className="relative grid grid-cols-[2.25rem_1fr] gap-4 md:grid-cols-[2.75rem_1fr] md:gap-6">
            <span
              className={`relative z-[1] mt-5 flex h-9 w-9 items-center justify-center rounded-full font-ui text-xs font-semibold md:h-11 md:w-11 md:text-sm ${
                s.support === 'yourTools'
                  ? 'border border-dashed border-line-strong bg-canvas text-muted'
                  : 'bg-[image:var(--grad-button)] text-white shadow-[0_8px_20px_-8px_rgba(91, 63, 224,0.7)]'
              }`}
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <article className={`card p-5 md:p-6 ${s.support === 'yourTools' ? 'border-dashed' : ''}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                  <span className="sr-only">{`${copy.stageLabel} ${i + 1}: `}</span>
                  {s.title}
                </h3>
                <SupportChip support={s.support} tone="light" />
              </div>
              <p className="mt-2.5 max-w-3xl text-[15px] leading-relaxed text-muted">{s.body}</p>
              {s.scope && <p className="mt-3 max-w-3xl border-l-2 border-line pl-3 text-[13.5px] leading-relaxed text-subtle">{s.scope}</p>}
            </article>
          </Reveal>
        ))}
      </ol>
      <p className="mt-6 font-ui text-[12px] text-subtle">{copy.note}</p>
    </section>
  );
}
