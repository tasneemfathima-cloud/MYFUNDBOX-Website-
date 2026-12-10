import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { HomeRedesignCopy, TrackTone } from '../../data/homeRedesignContent';

/*
 * Hero signature (2026-12-02 redesign): one fictional order travels from quote to booked revenue.
 * Stops light up one by one and each adds a line to the activity log. The payment is declined,
 * then recovered on retry, so the recovery step is visible.
 *
 * SSR, crawlers and reduced-motion visitors get the finished state (every stop done). With motion
 * allowed, the track restarts from the first stop after hydration and plays through once.
 */

const STEP_MS = 1100;
const TONE: Record<TrackTone, string> = {
  ink: 'var(--mfb-ink)',
  red: 'var(--mfb-negative)',
  green: 'var(--mfb-positive)',
};

export function RevenueTrack({ copy }: { copy: HomeRedesignCopy['track'] }) {
  const total = copy.stops.length;
  const [step, setStep] = useState(total);
  const timer = useRef<number | undefined>(undefined);

  const play = useCallback(() => {
    window.clearInterval(timer.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(total);
      return;
    }
    setStep(0);
    timer.current = window.setInterval(() => {
      setStep((s) => {
        if (s + 1 >= total) window.clearInterval(timer.current);
        return Math.min(s + 1, total);
      });
    }, STEP_MS);
  }, [total]);

  useEffect(() => {
    play();
    return () => window.clearInterval(timer.current);
  }, [play]);

  const recoveredAt = copy.stops.findIndex((s) => s.tone === 'green');

  return (
    <div className="vault-panel mt-14 overflow-hidden rounded-[14px] border border-ink bg-canvas">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-surface px-5 py-4 sm:px-6">
        <p className="m-0 text-[15px] font-semibold text-ink">{copy.caption}</p>
        <button
          type="button"
          onClick={play}
          className="min-h-11 cursor-pointer rounded-lg border border-line-strong bg-transparent px-3.5 text-[14px] font-semibold text-accent transition-colors hover:border-accent"
        >
          {copy.replay}
        </button>
      </div>

      {/* Vertical timeline below lg, one row of seven from lg up (a wrapped row would break the sequence). */}
      <ol className="m-0 grid list-none grid-cols-1 px-5 pb-2 pt-7 sm:px-6 lg:grid-cols-7">
        {copy.stops.map((s, i) => {
          const done = i < step;
          const latest = i === step - 1;
          let tone: TrackTone = s.tone ?? 'ink';
          let status = s.status;
          // The declined payment turns green once the recovery step has run.
          if (s.tone === 'red' && recoveredAt >= 0 && step > recoveredAt) {
            tone = 'green';
            status = copy.paymentRecovered;
          }
          const color = TONE[tone];
          const last = i === total - 1;
          return (
            <li key={s.title} className="relative pb-5 pl-9 lg:pb-0 lg:pl-0 lg:pr-3">
              {!last && (
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-[9px] top-[22px] w-0.5 transition-colors duration-300 lg:bottom-auto lg:left-[22px] lg:right-0 lg:top-[9px] lg:h-0.5 lg:w-auto"
                  style={{ background: i < step - 1 ? 'var(--mfb-ink)' : 'var(--mfb-line)' }}
                />
              )}
              <div
                aria-hidden="true"
                className={`vault-dot ${latest ? "is-latest" : ""} absolute left-0 top-0 box-border h-5 w-5 rounded-full border-2 lg:relative transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none`}
                style={{
                  borderColor: done ? color : 'var(--mfb-line-strong)',
                  background: done ? color : 'var(--mfb-surface)',
                  boxShadow: latest ? '0 0 0 6px rgba(208, 138, 91, 0.18)' : 'none',
                }}
              />
              <p className="mb-0.5 mt-0 font-display text-[19px] font-bold leading-5 tracking-[-0.01em] text-ink lg:mt-3.5 lg:text-[17px] xl:text-[19px]">{s.title}</p>
              <p className="m-0 text-[13px] text-subtle">{s.owner}</p>
              <p className="mb-0 mt-1 text-[13px] font-semibold lg:mt-2" style={{ color: done ? color : 'var(--mfb-subtle)' }}>
                {done ? status : copy.waiting}
              </p>
            </li>
          );
        })}
      </ol>

      <div
        role="log"
        aria-label={copy.logLabel}
        aria-live="polite"
        className="mx-5 mb-5 mt-4 min-h-[120px] rounded-[10px] border border-line bg-surface px-5 py-4 sm:mx-6 sm:mb-6"
      >
        {copy.stops.slice(0, step).map((s) => (
          <p key={s.title} className="num m-0 flex gap-3.5 border-b border-line/60 py-[7px] text-[15px] text-ink last:border-b-0">
            <span className="min-w-[56px] shrink-0 text-subtle">{s.time}</span>
            <span>{s.log}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
