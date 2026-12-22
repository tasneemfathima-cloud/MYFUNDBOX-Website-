import type { LocaleCode } from '../utils/formatting';
import { STRATEGIC_PATHS } from './strategicContent';

/**
 * Category-wise integrations directory for /integrations (EN + DE), added 2026-12-22.
 *
 * Status: on 2026-12-22 the MYFUNDBOX team confirmed that every integration in the old
 * myfundbox.com directory is live (HubSpot, Pipedrive, Brevo, Mailchimp, DocuSign, Microsoft 365,
 * Telegram, WhatsApp, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment, Stripe Invoicing,
 * BuchhaltungsButler, FastBill, orgaMAX, Sage Active and WISO Buhl, in addition to the earlier
 * confirmed list). DATEV is "coming soon". Instamojo was removed at the team's request.
 *
 * Captions only say what kind of tool each one is. What each integration transfers is not
 * described here, since it differs by integration and has not been documented per tool.
 * `href` points to a page built in this repo; integrations without one are listed without a link
 * (the old myfundbox.com/integrations/<slug> pages returned 404 on 2026-12-22).
 */

export type DirectoryCategory =
  | 'payments'
  | 'accounting'
  | 'crm'
  | 'marketing'
  | 'tax'
  | 'esign'
  | 'messaging'
  | 'automation'
  | 'cloud';

export interface DirectoryItem {
  name: string;
  category: DirectoryCategory;
  role: Record<LocaleCode, string>;
  logoSrc?: string;
  href?: string;
  comingSoon?: boolean;
}

export const DIRECTORY_CATEGORIES: {
  key: DirectoryCategory;
  title: Record<LocaleCode, string>;
  intro: Record<LocaleCode, string>;
  href?: string;
}[] = [
  {
    key: 'payments',
    title: { en: 'Payment gateways', de: 'Zahlungsanbieter' },
    intro: {
      en: 'Collect subscription payments through the providers you already use. Connect one or several.',
      de: 'Ziehen Sie Abo-Zahlungen über die Anbieter ein, die Sie bereits nutzen. Einer oder mehrere.',
    },
    href: STRATEGIC_PATHS.paymentGateways,
  },
  {
    key: 'accounting',
    title: { en: 'Accounting software', de: 'Buchhaltungssoftware' },
    intro: {
      en: 'Hand paid invoices to your accounting tool, so your books follow your billing.',
      de: 'Bezahlte Rechnungen gehen an Ihre Buchhaltung, damit die Bücher der Abrechnung folgen.',
    },
    href: STRATEGIC_PATHS.accounting,
  },
  {
    key: 'crm',
    title: { en: 'CRM & sales', de: 'CRM & Vertrieb' },
    intro: {
      en: 'Keep customer and billing data in step with the CRM your sales team works in.',
      de: 'Kunden- und Abrechnungsdaten im Einklang mit dem CRM Ihres Vertriebs.',
    },
    href: '/integrations/crm',
  },
  {
    key: 'marketing',
    title: { en: 'Email marketing', de: 'E-Mail-Marketing' },
    intro: {
      en: 'Connect billing to the tools you use to reach customers by email.',
      de: 'Verbinden Sie die Abrechnung mit Ihren Tools für Kunden-E-Mails.',
    },
  },
  {
    key: 'tax',
    title: { en: 'Tax', de: 'Steuern' },
    intro: {
      en: 'Calculate tax on invoices with a dedicated tax engine.',
      de: 'Steuern auf Rechnungen mit einer spezialisierten Steuer-Engine berechnen.',
    },
  },
  {
    key: 'esign',
    title: { en: 'Productivity & e-signature', de: 'Produktivität & E-Signatur' },
    intro: {
      en: 'Work with MYFUNDBOX alongside your office and contract tools.',
      de: 'Arbeiten Sie mit MYFUNDBOX neben Ihren Office- und Vertragstools.',
    },
  },
  {
    key: 'messaging',
    title: { en: 'Messaging', de: 'Messaging' },
    intro: {
      en: 'Reach customers on the messaging apps they already use.',
      de: 'Erreichen Sie Kunden in den Messengern, die sie schon nutzen.',
    },
  },
  {
    key: 'automation',
    title: { en: 'Automation', de: 'Automatisierung' },
    intro: {
      en: 'Trigger workflows in thousands of apps when something happens in billing.',
      de: 'Workflows in tausenden Apps auslösen, wenn in der Abrechnung etwas passiert.',
    },
  },
  {
    key: 'cloud',
    title: { en: 'Cloud', de: 'Cloud' },
    intro: {
      en: 'Where MYFUNDBOX runs and where you can buy it.',
      de: 'Wo MYFUNDBOX läuft und wo Sie es kaufen können.',
    },
    href: STRATEGIC_PATHS.cloud,
  },
];

const LOGO = (file: string) => `/assets/integrations/${file}`;
const r = (en: string, de: string) => ({ en, de });

export const DIRECTORY_ITEMS: DirectoryItem[] = [
  // Payment gateways
  { name: 'Stripe', category: 'payments', logoSrc: LOGO('stripe.png'), role: r('Cards and local payment methods', 'Karten und lokale Zahlarten'), href: STRATEGIC_PATHS.paymentGateways },
  { name: 'GoCardless', category: 'payments', logoSrc: LOGO('gocardless.png'), role: r('Direct debit', 'Lastschrift'), href: STRATEGIC_PATHS.paymentGateways },
  { name: 'Mollie', category: 'payments', logoSrc: LOGO('mollie.png'), role: r('European payment methods', 'Europäische Zahlarten'), href: STRATEGIC_PATHS.paymentGateways },
  { name: 'PayPal', category: 'payments', logoSrc: LOGO('paypal.png'), role: r('PayPal payments', 'PayPal-Zahlungen'), href: STRATEGIC_PATHS.paymentGateways },
  { name: 'Checkout.com', category: 'payments', logoSrc: LOGO('checkout.png'), role: r('Card payments', 'Kartenzahlungen'), href: STRATEGIC_PATHS.paymentGateways },
  { name: 'Adyen', category: 'payments', role: r('Global payment platform', 'Globale Zahlungsplattform') },
  { name: '2Checkout', category: 'payments', role: r('Global online payments', 'Globale Online-Zahlungen') },
  { name: 'Razorpay', category: 'payments', role: r('Payments in India', 'Zahlungen in Indien') },
  { name: 'Payrexx', category: 'payments', role: r('Payments in Switzerland and Europe', 'Zahlungen in der Schweiz und Europa') },
  { name: 'Micropayment', category: 'payments', role: r('Payment provider, Germany', 'Zahlungsanbieter, Deutschland') },
  { name: 'Stripe Invoicing', category: 'payments', role: r('Invoices paid through Stripe', 'Rechnungen über Stripe bezahlen') },

  // Accounting software
  { name: 'QuickBooks', category: 'accounting', logoSrc: LOGO('quickbooks.png'), role: r('Accounting', 'Buchhaltung'), href: STRATEGIC_PATHS.accounting },
  { name: 'Xero', category: 'accounting', logoSrc: LOGO('xero.png'), role: r('Accounting', 'Buchhaltung'), href: STRATEGIC_PATHS.accounting },
  { name: 'sevdesk', category: 'accounting', logoSrc: LOGO('sevdesk.png'), role: r('Accounting, Germany', 'Buchhaltung, Deutschland'), href: STRATEGIC_PATHS.accounting },
  { name: 'Lexware Office', category: 'accounting', logoSrc: LOGO('lexware.png'), role: r('Accounting, Germany', 'Buchhaltung, Deutschland'), href: STRATEGIC_PATHS.accounting },
  { name: 'Zoho Books', category: 'accounting', logoSrc: LOGO('zoho-books.png'), role: r('Accounting', 'Buchhaltung'), href: STRATEGIC_PATHS.accounting },
  { name: 'FreshBooks', category: 'accounting', logoSrc: LOGO('freshbooks.png'), role: r('Accounting', 'Buchhaltung'), href: STRATEGIC_PATHS.accounting },
  { name: 'Papierkram', category: 'accounting', logoSrc: LOGO('papierkram.png'), role: r('Accounting, Germany', 'Buchhaltung, Deutschland'), href: STRATEGIC_PATHS.accounting },
  { name: 'BuchhaltungsButler', category: 'accounting', role: r('Accounting, Germany', 'Buchhaltung, Deutschland') },
  { name: 'FastBill', category: 'accounting', role: r('Invoicing and accounting, Germany', 'Rechnungen und Buchhaltung, Deutschland') },
  { name: 'orgaMAX', category: 'accounting', role: r('Business software, Germany', 'Bürosoftware, Deutschland') },
  { name: 'Sage Active', category: 'accounting', role: r('Accounting', 'Buchhaltung') },
  { name: 'WISO Buhl', category: 'accounting', role: r('Accounting, Germany', 'Buchhaltung, Deutschland') },
  { name: 'DATEV', category: 'accounting', role: r('Bookkeeping with your tax adviser', 'Buchhaltung mit Ihrem Steuerberater'), href: `${STRATEGIC_PATHS.accounting}#datev`, comingSoon: true },

  // CRM & sales
  { name: 'Salesforce', category: 'crm', role: r('Sales CRM', 'Vertriebs-CRM'), href: '/integrations/crm' },
  { name: 'HubSpot', category: 'crm', role: r('CRM and marketing', 'CRM und Marketing') },
  { name: 'Pipedrive', category: 'crm', role: r('Sales pipeline CRM', 'Vertriebs-CRM mit Pipeline') },

  // Email marketing
  { name: 'Brevo', category: 'marketing', role: r('Email and SMS marketing', 'E-Mail- und SMS-Marketing') },
  { name: 'Mailchimp', category: 'marketing', role: r('Email marketing', 'E-Mail-Marketing') },

  // Tax
  { name: 'Avalara', category: 'tax', logoSrc: LOGO('avalara.png'), role: r('Tax calculation', 'Steuerberechnung'), href: '/integrations/avalara' },

  // Productivity & e-signature
  { name: 'DocuSign', category: 'esign', role: r('E-signature', 'E-Signatur') },
  { name: 'Microsoft 365', category: 'esign', role: r('Office and email', 'Office und E-Mail') },

  // Messaging
  { name: 'WhatsApp', category: 'messaging', role: r('Customer messaging', 'Kundennachrichten') },
  { name: 'Telegram', category: 'messaging', role: r('Customer messaging', 'Kundennachrichten') },

  // Automation
  { name: 'Zapier', category: 'automation', logoSrc: LOGO('zapier.svg'), role: r('Workflow automation', 'Workflow-Automatisierung') },

  // Cloud
  { name: 'Google Cloud', category: 'cloud', logoSrc: LOGO('googlecloud.png'), role: r('Hosting, Frankfurt (EU)', 'Hosting, Frankfurt (EU)'), href: STRATEGIC_PATHS.cloud },
  { name: 'Microsoft Azure', category: 'cloud', logoSrc: LOGO('azure.svg'), role: r('Azure Marketplace', 'Azure Marketplace'), href: STRATEGIC_PATHS.cloud },
];

export const DIRECTORY_COPY: Record<
  LocaleCode,
  {
    jump: string;
    search: string;
    searchPlaceholder: string;
    noResults: string;
    comingSoon: string;
    viewCategory: string;
    count: (n: number) => string;
    apiTitle: string;
    apiBody: string;
    apiCta: string;
    missingTitle: string;
    missingBody: string;
    missingCta: string;
    note: string;
  }
> = {
  en: {
    jump: 'Categories',
    search: 'Search integrations',
    searchPlaceholder: 'Search by name, e.g. HubSpot',
    noResults: 'No integration matches that name. Ask us in a demo whether your tool can be connected.',
    comingSoon: 'Coming soon',
    viewCategory: 'Read more',
    count: (n) => `${n} integration${n === 1 ? '' : 's'}`,
    apiTitle: 'Build your own with the API',
    apiBody: 'Use the MYFUNDBOX REST API and webhooks to connect tools that are not listed here.',
    apiCta: 'API & webhooks',
    missingTitle: 'Missing a tool?',
    missingBody: 'Tell us what you use. We will show you how it fits with your billing.',
    missingCta: 'Book a demo',
    note: 'Capabilities and availability differ by integration and region. Integrations are not official partnerships unless stated.',
  },
  de: {
    jump: 'Kategorien',
    search: 'Integrationen durchsuchen',
    searchPlaceholder: 'Nach Namen suchen, z. B. HubSpot',
    noResults: 'Keine Integration mit diesem Namen. Fragen Sie uns in einer Demo, ob Ihr Tool angebunden werden kann.',
    comingSoon: 'Demnächst',
    viewCategory: 'Mehr erfahren',
    count: (n) => `${n} Integration${n === 1 ? '' : 'en'}`,
    apiTitle: 'Eigene Anbindungen über die API',
    apiBody: 'Verbinden Sie nicht aufgeführte Tools über die REST-API und Webhooks von MYFUNDBOX.',
    apiCta: 'API & Webhooks',
    missingTitle: 'Ihr Tool fehlt?',
    missingBody: 'Sagen Sie uns, was Sie nutzen. Wir zeigen Ihnen, wie es zu Ihrer Abrechnung passt.',
    missingCta: 'Demo buchen',
    note: 'Funktionen und Verfügbarkeit unterscheiden sich je nach Integration und Region. Integrationen sind keine offiziellen Partnerschaften, sofern nicht angegeben.',
  },
};
