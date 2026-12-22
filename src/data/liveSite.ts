import type { LocaleCode } from '../utils/formatting';

/**
 * Pages that live on the current production marketing site (myfundbox.com) and are NOT
 * rebuilt in this repository yet.
 *
 * Integration pages: myfundbox.com/sitemap.xml (read 2026-11-25) listed the /integrations index
 * plus 34 /integrations/<slug> pages, each with a /de/integrations/<slug> twin. Those live pages
 * returned 404 on 2026-12-22, so this repo now hosts /integrations and /integrations/avalara and
 * 301s every other old URL to the page that covers it (INTEGRATION_PAGE_FOR_SLUG, redirects.ts).
 */
export const LIVE_SITE_ORIGIN = 'https://myfundbox.com';

/** Exact slugs from the live sitemap. Note the capital C in "Checkout" (kept as published). */
export const LIVE_INTEGRATION_SLUGS = [
  '2checkout', 'Checkout', 'adyen', 'avalara', 'brevo', 'buchhaltungsbutler', 'docusign', 'fastbill',
  'freshbooks', 'gocardless', 'hubspot', 'lexware-office', 'mailchimp', 'micropayment', 'microsoft-365',
  'mollie', 'orgamax', 'papierkram', 'paypal', 'payrexx', 'pipedrive', 'quickbooks', 'razorpay',
  'sage-active', 'salesforce', 'sevdesk', 'stripe', 'stripe-invoicing', 'telegram', 'whatsapp',
  'wiso-buhl', 'xero', 'zapier', 'zoho-books',
] as const;

export type LiveIntegrationSlug = (typeof LIVE_INTEGRATION_SLUGS)[number];

/** Every live integration URL path that must be preserved (index + 34 pages, EN and DE). */
export const LIVE_INTEGRATION_PATHS: readonly string[] = [
  '/integrations',
  '/de/integrations',
  ...LIVE_INTEGRATION_SLUGS.flatMap((s) => [`/integrations/${s}`, `/de/integrations/${s}`]),
];

/**
 * Where each old integration lives on this site (English path; may carry a #category anchor on
 * /integrations). The old myfundbox.com/integrations/<slug> pages returned 404 on 2026-12-22, so
 * links point here instead, and the old URLs 301 to the matching page (see redirects.ts).
 */
const PAY = '/integrations/payment-gateways';
const ACC = '/integrations/accounting';
export const INTEGRATION_PAGE_FOR_SLUG: Record<LiveIntegrationSlug, string> = {
  stripe: PAY, gocardless: PAY, mollie: PAY, paypal: PAY, Checkout: PAY, adyen: PAY, '2checkout': PAY,
  razorpay: PAY, payrexx: PAY, micropayment: PAY, 'stripe-invoicing': PAY,
  quickbooks: ACC, xero: ACC, sevdesk: ACC, 'lexware-office': ACC, 'zoho-books': ACC, freshbooks: ACC,
  papierkram: ACC, buchhaltungsbutler: ACC, fastbill: ACC, orgamax: ACC, 'sage-active': ACC, 'wiso-buhl': ACC,
  avalara: '/integrations/avalara',
  salesforce: '/integrations/crm',
  hubspot: '/integrations#crm',
  pipedrive: '/integrations#crm',
  brevo: '/integrations#marketing',
  mailchimp: '/integrations#marketing',
  docusign: '/integrations#esign',
  'microsoft-365': '/integrations#esign',
  telegram: '/integrations#messaging',
  whatsapp: '/integrations#messaging',
  zapier: '/integrations#automation',
};

/** English path of the page that covers an integration (the directory when slug is null). */
export function integrationPath(slug: LiveIntegrationSlug | null): string {
  return slug ? INTEGRATION_PAGE_FOR_SLUG[slug] : '/integrations';
}

/** Same, localized: German pages live under /de. */
export function integrationHref(slug: LiveIntegrationSlug | null, locale: LocaleCode = 'en'): string {
  return `${locale === 'de' ? '/de' : ''}${integrationPath(slug)}`;
}

/**
 * Integrations the new site names publicly: only those confirmed by the MYFUNDBOX team
 * (docs/PROJECT_PROGRESS.md §3, 2026-11-19) AND published as a live integration page.
 * The live directory also lists ~23 more names, some under a "Coming Soon" tab, with no
 * status per card; they stay off the new site until their status is confirmed
 * (docs/PHASE-3A-outstanding-evidence.md). None is described as an official partner.
 */
export type ConfirmedIntegrationCategory = 'payments' | 'accounting' | 'tax' | 'automation';

export interface ConfirmedIntegration {
  name: string;
  slug: LiveIntegrationSlug;
  category: ConfirmedIntegrationCategory;
  /** Logo file in /public, as already published on myfundbox.com. */
  logoSrc: string;
}

const LOGO = (file: string) => `/assets/integrations/${file}`;

export const CONFIRMED_INTEGRATIONS: ConfirmedIntegration[] = [
  { name: 'Stripe', slug: 'stripe', category: 'payments', logoSrc: LOGO('stripe.png') },
  { name: 'GoCardless', slug: 'gocardless', category: 'payments', logoSrc: LOGO('gocardless.png') },
  { name: 'Mollie', slug: 'mollie', category: 'payments', logoSrc: LOGO('mollie.png') },
  { name: 'PayPal', slug: 'paypal', category: 'payments', logoSrc: LOGO('paypal.png') },
  { name: 'Checkout.com', slug: 'Checkout', category: 'payments', logoSrc: LOGO('checkout.png') },
  { name: 'QuickBooks', slug: 'quickbooks', category: 'accounting', logoSrc: LOGO('quickbooks.png') },
  { name: 'Xero', slug: 'xero', category: 'accounting', logoSrc: LOGO('xero.png') },
  { name: 'sevdesk', slug: 'sevdesk', category: 'accounting', logoSrc: LOGO('sevdesk.png') },
  { name: 'Lexware Office', slug: 'lexware-office', category: 'accounting', logoSrc: LOGO('lexware.png') },
  { name: 'Zoho Books', slug: 'zoho-books', category: 'accounting', logoSrc: LOGO('zoho-books.png') },
  { name: 'FreshBooks', slug: 'freshbooks', category: 'accounting', logoSrc: LOGO('freshbooks.png') },
  { name: 'Papierkram', slug: 'papierkram', category: 'accounting', logoSrc: LOGO('papierkram.png') },
  { name: 'Avalara', slug: 'avalara', category: 'tax', logoSrc: LOGO('avalara.png') },
  { name: 'Zapier', slug: 'zapier', category: 'automation', logoSrc: LOGO('zapier.svg') },
];

export const INTEGRATION_CATEGORY_LABELS: Record<LocaleCode, Record<ConfirmedIntegrationCategory, string>> = {
  en: { payments: 'Payment gateway', accounting: 'Accounting', tax: 'Tax', automation: 'Automation' },
  de: { payments: 'Zahlungsanbieter', accounting: 'Buchhaltung', tax: 'Steuern', automation: 'Automatisierung' },
};
