import React from 'react';
import { X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { LOCALE_UI_COPY } from '../data/siteConfig';
import { SUPPORTED_LOCALES } from '../utils/formatting';
import { germanVersionOf } from '../utils/languagePreference';

/** EN/DE switch for the ink header menu and footer. */
export function LanguageSwitch({ large = false }: { large?: boolean }) {
  const { locale, switchLocale } = useRouter();
  return (
    <div
      role="group"
      aria-label={locale === 'de' ? 'Sprache' : 'Language'}
      className="inline-flex rounded-lg border border-[#3a322c] p-0.5"
    >
      {SUPPORTED_LOCALES.map((loc) => (
        <button
          key={loc}
          type="button"
          lang={loc}
          onClick={() => switchLocale(loc)}
          aria-pressed={locale === loc}
          aria-label={large ? undefined : LOCALE_UI_COPY[loc].languageName}
          className={`cursor-pointer rounded-md font-semibold transition-colors ${
            large ? 'px-4 py-2.5 text-[15px]' : 'px-2.5 py-1 text-xs uppercase'
          } ${locale === loc ? 'bg-[#9c5530] text-white' : 'text-[#cfc5b7] hover:text-white'}`}
        >
          {large ? LOCALE_UI_COPY[loc].languageName : loc}
        </button>
      ))}
    </div>
  );
}

/**
 * Offers the German version to visitors whose browser is set to German. Never redirects.
 * Sits above the sticky header and scrolls away. Not in the prerendered HTML, because the
 * browser language is only known after the page has started.
 */
export function LanguageBar() {
  const { pathname, offerGerman, switchLocale, dismissLanguageOffer } = useRouter();
  if (!offerGerman || !germanVersionOf(pathname)) return null;
  return (
    <aside lang="de" aria-label="Sprachauswahl" className="border-b border-line bg-surface font-ui text-ink">
      <div className="container-x flex items-center justify-between gap-3 py-1.5 md:justify-center md:gap-5">
        <p className="text-[14px] leading-snug">Diese Seite gibt es auch auf Deutsch.</p>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => switchLocale('de')}
            className="btn-primary cursor-pointer whitespace-nowrap px-3.5 py-2 text-[14px]"
          >
            <span>
              Auf Deutsch<span className="hidden sm:inline"> lesen</span>
            </span>
          </button>
          <button
            type="button"
            onClick={dismissLanguageOffer}
            aria-label="Hinweis schließen"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-soft hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
