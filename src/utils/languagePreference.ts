import { pageExists, pathForLocale, splitLocale } from '../data/pagesRegistry';
import type { LocaleCode } from './formatting';

/** localStorage key. Written only when the visitor picks a language or closes the language bar. */
export const LANGUAGE_STORAGE_KEY = 'myfundbox_language';

export function parseSavedLanguage(value: string | null): LocaleCode | null {
  return value === 'de' || value === 'en' ? value : null;
}

/** True when German is the browser's first language, not just one further down the list. */
export function prefersGerman(languages: readonly string[]): boolean {
  return /^de(-|$)/i.test(languages[0] ?? '');
}

/** The German version of an English page, or null when there is none (or the page is already German). */
export function germanVersionOf(pathname: string): string | null {
  const { locale, suffix } = splitLocale(pathname);
  if (locale === 'de') return null;
  const german = pathForLocale('de', suffix);
  return pageExists(pathname) && pageExists(german) ? german : null;
}
