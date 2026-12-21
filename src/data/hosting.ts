/**
 * The single approved wording for hosting and data location (confirmed by the MYFUNDBOX team,
 * 2026-12-16): MYFUNDBOX is hosted on Google Cloud, with data stored in Frankfurt, EU.
 * Use `sentence` wherever a full sentence fits, and the short forms only where space is tight
 * (badges, map pins, table cells). Do not name another provider, a region code, or a
 * certification here unless it has been confirmed.
 *
 * Kept free of imports so any data module can use it without creating an import cycle.
 */
export const HOSTING = {
  sentence: {
    en: 'MYFUNDBOX runs on Google Cloud, and your data is stored in Frankfurt, in the EU.',
    de: 'MYFUNDBOX läuft auf Google Cloud, und Ihre Daten werden in Frankfurt in der EU gespeichert.',
  },
  /** For table cells and compliance fields. */
  label: {
    en: 'Google Cloud hosting, data stored in Frankfurt, EU',
    de: 'Hosting auf Google Cloud, Datenspeicherung in Frankfurt, EU',
  },
  /** For badges, pins and stat labels. */
  short: {
    en: 'Data stored in Frankfurt, EU',
    de: 'Datenspeicherung in Frankfurt, EU',
  },
} as const;
