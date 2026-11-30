import type { LocaleCode } from '../utils/formatting';

/*
 * Customer logo marquee (homepage, below the hero). Added 2026-11-30.
 *
 * Source of customer identities: Subscription_Cusotmers.xls (487 unique company names), kept
 * outside the repo because it holds personal contact data. Selection rules:
 *  - the sign-up used a business email at the company's own domain (free-mail sign-ups excluded:
 *    a company name alone can't be tied to the real business);
 *  - the company name in the sheet matches the business at that domain;
 *  - the website is live and the logo was downloaded from that same official website;
 *  - first-name-only entries, sites that were down or under construction, marketplaces
 *    (AppSumo) and logos that turned out to belong to someone else were excluded.
 * Checked 2026-11-30. Logos are stored locally in public/assets/customers (no hotlinks) and are
 * shown in their original colours. `tile: 'dark'` is used only where the company publishes a
 * white logo, so it sits on navy instead of being recoloured.
 * Customer permission to show the logos is not yet confirmed: docs/PHASE-3A-outstanding-evidence.md §9.
 */

export interface CustomerLogo {
  /** Company name as shown on its website (used for the alt text). */
  name: string;
  /** Official website the logo was taken from. */
  website: string;
  /** Company name as it appears in the customer spreadsheet. */
  sheetName: string;
  logo: string;
  tile: 'light' | 'dark';
}

export const CUSTOMER_LOGOS: CustomerLogo[] = [
  { name: 'vermicon AG', sheetName: 'vermicon', website: 'https://www.vermicon.com', logo: '/assets/customers/vermicon.svg', tile: 'light' },
  { name: 'Davis Index', sheetName: 'Davis', website: 'https://www.davisindex.com', logo: '/assets/customers/davis-index.png', tile: 'light' },
  { name: 'Enlighten Designs', sheetName: 'Enlighten', website: 'https://www.enlighten.co.nz', logo: '/assets/customers/enlighten-designs.svg', tile: 'dark' },
  { name: 'BeeTrip', sheetName: 'BeeTrip', website: 'https://beetrip.pro', logo: '/assets/customers/beetrip.svg', tile: 'light' },
  { name: 'Binfo GmbH', sheetName: 'Binfo', website: 'https://www.binfo.ch', logo: '/assets/customers/binfo.png', tile: 'light' },
  { name: 'OVO – Ondernemers voor Ondernemers', sheetName: 'OVO', website: 'https://ondernemersvoorondernemers.be', logo: '/assets/customers/ovo.svg', tile: 'light' },
  { name: 'Cotswold Web', sheetName: 'Cotswold', website: 'https://www.cotswoldweb.co.uk', logo: '/assets/customers/cotswold-web.svg', tile: 'dark' },
  { name: 'Approved Movers', sheetName: 'approved-movers', website: 'https://approved-movers.com', logo: '/assets/customers/approved-movers.png', tile: 'light' },
  { name: 'verrocchio Institute', sheetName: 'verrocchio', website: 'https://www.verrocchio.institute', logo: '/assets/customers/verrocchio-institute.svg', tile: 'light' },
  { name: 'Kin Dental Studio', sheetName: 'KIN', website: 'https://kin.dental', logo: '/assets/customers/kin-dental-studio.svg', tile: 'light' },
  { name: 'OBUS Group', sheetName: 'OBUS', website: 'https://obusgroup.com', logo: '/assets/customers/obus-group.png', tile: 'light' },
  { name: 'EQTRADING, Inc.', sheetName: 'EQTRADING', website: 'https://www.eqtrading.com', logo: '/assets/customers/eqtrading.svg', tile: 'dark' },
  { name: 'Visuer', sheetName: 'Visuer', website: 'https://visuer.com', logo: '/assets/customers/visuer.png', tile: 'light' },
  { name: 'ITK Information Services', sheetName: 'ITK', website: 'https://itkinfo.com', logo: '/assets/customers/itk.png', tile: 'light' },
  { name: 'Hashtag Company', sheetName: 'Hashtag', website: 'https://hashtagcompany.nl', logo: '/assets/customers/hashtag-company.svg', tile: 'light' },
  { name: 'Human Relief', sheetName: 'Human', website: 'https://www.humanrelief.at', logo: '/assets/customers/human-relief.webp', tile: 'light' },
  { name: 'Webco', sheetName: 'Webco', website: 'https://www.webco.no', logo: '/assets/customers/webco.png', tile: 'light' },
  { name: 'Wasacon', sheetName: 'Wasa', website: 'https://wasacon.com', logo: '/assets/customers/wasacon.png', tile: 'light' },
  { name: 'Spisek', sheetName: 'Spisek', website: 'https://spisek.si', logo: '/assets/customers/spisek.png', tile: 'light' },
  { name: 'Templeton Dance Studio', sheetName: 'Templeton', website: 'https://www.templetondance.com.au', logo: '/assets/customers/templeton-dance-studio.png', tile: 'light' },
];

export const CUSTOMER_LOGOS_COPY: Record<LocaleCode, { heading: string; body: string; logoAlt: (name: string) => string; label: string }> = {
  en: {
    heading: 'Trusted by Businesses Worldwide',
    body: 'Join businesses simplifying subscription billing and revenue management with MYFUNDBOX.',
    logoAlt: (name) => `${name} logo`,
    label: 'Customer logos',
  },
  de: {
    heading: 'Unternehmen weltweit vertrauen MYFUNDBOX',
    body: 'Schließen Sie sich Unternehmen an, die ihre Abo-Abrechnung und ihr Revenue Management mit MYFUNDBOX vereinfachen.',
    logoAlt: (name) => `Logo von ${name}`,
    label: 'Kundenlogos',
  },
};
