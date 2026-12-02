import React, { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { HomeRedesignCopy, ModelKey } from '../../data/homeRedesignContent';
import { AppLink } from '../ReusableBlocks';
import { useLocalHref } from '../../utils/navLinks';

/*
 * "Charge the way your business actually sells": four business models as an ARIA tab set
 * (arrow keys, Home and End move between tabs). Industrial is selected first, the same order
 * as the hero's sample order. Prices are sample figures and are labelled as such.
 */
export function ModelTabs({ copy }: { copy: HomeRedesignCopy['models'] }) {
  const localHref = useLocalHref();
  const [selected, setSelected] = useState<ModelKey>('industrial');
  const tabRefs = useRef<Partial<Record<ModelKey, HTMLButtonElement | null>>>({});
  const current = copy.tabs.find((t) => t.key === selected) ?? copy.tabs[0];

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = copy.tabs.length - 1;
    const next =
      e.key === 'ArrowRight' ? (index === last ? 0 : index + 1)
      : e.key === 'ArrowLeft' ? (index === 0 ? last : index - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    const key = copy.tabs[next].key;
    setSelected(key);
    tabRefs.current[key]?.focus();
  };

  return (
    <>
      <div role="tablist" aria-label={copy.tabsLabel} className="mb-6 flex flex-wrap gap-2">
        {copy.tabs.map((t, i) => {
          const on = t.key === selected;
          return (
            <button
              key={t.key}
              ref={(el) => {
                tabRefs.current[t.key] = el;
              }}
              type="button"
              role="tab"
              id={`model-tab-${t.key}`}
              aria-selected={on}
              aria-controls="model-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setSelected(t.key)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`min-h-11 cursor-pointer rounded-full border border-ink px-5 text-[16px] font-semibold transition-colors ${
                on ? 'bg-ink text-on-ink' : 'bg-surface text-ink hover:bg-canvas'
              }`}
            >
              {t.name}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="model-panel"
        aria-labelledby={`model-tab-${current.key}`}
        tabIndex={0}
        className="flex flex-wrap gap-8 rounded-[14px] border border-line bg-surface p-6 sm:p-9"
      >
        <div className="flex-[1_1_380px]">
          <h3 className="mb-3 mt-0 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-ink">{current.title}</h3>
          <p className="mb-5 mt-0 max-w-[480px] text-muted">{current.blurb}</p>
          <AppLink href={localHref(current.href)} className="link-arrow">
            {current.link}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
        </div>
        <div className="flex-[1_1_380px] rounded-[10px] border border-line px-5 pb-4 pt-2">
          <dl className="m-0">
            {current.rows.map((r) => (
              <div key={r.label} className="num flex justify-between gap-4 border-b border-line/60 py-3">
                <dt className="text-ink">{r.label}</dt>
                <dd className="m-0 text-right font-semibold text-ink">{r.value}</dd>
              </div>
            ))}
          </dl>
          <p className="num mb-0 mt-3.5 font-semibold text-accent">{current.total}</p>
          <p className="mb-0 mt-1.5 text-[13px] text-subtle">{copy.sample}</p>
        </div>
      </div>
    </>
  );
}
