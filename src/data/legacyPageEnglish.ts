import type { LocaleCode } from '../utils/formatting';

/**
 * English versions of German-only strings that the product and pricing pages rendered on English
 * URLs too (found in the 2026-12-02 design review). Keys are the German source strings, so the
 * German pages are unchanged. Use `inLocale(locale)` to get a lookup function.
 *
 * Wording follows docs/PHASE-3A-outstanding-evidence.md: "Multi-Gateway-Routing" is described as
 * several gateways side by side (routing between gateways is not confirmed), in both languages.
 */
const EN: Record<string, string> = {
  // Product page: module bullet lists
  'Stripe für Kreditkarten, Apple Pay und Google Pay': 'Stripe for cards, Apple Pay and Google Pay',
  'GoCardless für kostengünstige SEPA-Lastschriften und Bacs': 'GoCardless for low-cost SEPA Direct Debit and Bacs',
  'Mollie für iDEAL, Bancontact und europäische Zahlungsmethoden': 'Mollie for iDEAL, Bancontact and European payment methods',
  'PayPal für weltweite Kundenzahlungen': 'PayPal for customer payments worldwide',
  'Monatliche, quartalsweise und jährliche Abrechnung': 'Monthly, quarterly and annual billing',
  'Testphasen (Trial Management) mit automatischer Konvertierung': 'Free trials that convert automatically',
  'Rabatt-Gutscheine (Prozentual oder Festbetrag)': 'Coupons as a percentage or a fixed amount',
  'Optionale Add-ons und modulare Zusatzpakete': 'Optional add-ons and extra packages',
  'Ein-Klick-Pay-Links für Angebote und Einmalzahlungen': 'One-click pay links for offers and one-time payments',
  'iFrame- oder Hosted-Checkout unter eigener Domain': 'Embedded or hosted checkout on your own domain',
  'Unterstützung für 3D Secure 2 und SCA': '3D Secure 2 and SCA support',
  'Vollständig für mobile Endgeräte optimiert': 'Works on phones and tablets',
  'Intelligente Wiederholungsversuche bei Kartenfehlern': 'Automatic retries when a card payment fails',
  'Proaktive Erinnerungs-E-Mails vor Kartenablauf': 'Reminder emails before a card expires',
  'Direkter Self-Cure-Link zur Aktualisierung der Zahlungsart': 'A direct link for customers to update their payment method',
  'Detailliertes Tracking geretteter Umsätze': 'Tracking of recovered revenue',
  'Zahlungsdaten selbstständig aktualisieren': 'Customers update their payment details',
  'Historische PDF-Rechnungen herunterladen': 'Download past invoices as PDF',
  'Tarif-Upgrades und Zusatzpakete buchen': 'Upgrade plans and add packages',
  'Vollständig an Ihr Markendesign anpassbar': 'Matches your brand design',
  'Automatische VIES-Validierung für EU-Unternehmen': 'Automatic VIES VAT ID checks for EU businesses',
  'Steuer- und Währungstrennung nach europäischen Richtlinien': 'Tax and currency shown separately, following EU rules',
  'Direkte Schnittstelle zu sevDesk und Lexware': 'Direct connection to sevDesk and Lexware',
  'Schnittstellen zu QuickBooks und Xero': 'Connections to QuickBooks and Xero',
  '0 % Umsatzabzug · Datenspeicherung in Frankfurt, EU': '0% revenue cut · Data stored in Frankfurt, EU',

  // Pricing page: comparison table
  'Aktive Abonnenten': 'Active subscribers',
  'Bis 25': 'Up to 25',
  'Bis 500': 'Up to 500',
  'Ohne Limit': 'Unlimited',
  'Umsatzbeteiligung': 'Revenue share',
  'Wiederkehrende Abrechnung': 'Recurring billing intervals',
  'Testphasen und Gutscheine': 'Free trials and coupon codes',
  'Zubuchbare Add-ons': 'Add-on products',
  'Stripe (Karten, Apple Pay)': 'Stripe (cards, Apple Pay)',
  'GoCardless (SEPA-Lastschrift)': 'GoCardless (SEPA Direct Debit)',
  'Mehrere Zahlungsanbieter gleichzeitig': 'Several gateways side by side',
  'Checkout-Seite und Zahlungslinks': 'Hosted Checkout & Pay Links',
  'Smart Dunning mit neuem Einzug': 'Smart Dunning & Retries',
  'Checkout unter eigener Domain': 'Checkout on your own domain',
  'Kundenportal My Portal': 'Customer self-service portal',
  'Automatische USt.-Prüfung für die EU': 'Automatic EU VAT checks',
  'sevdesk und Lexware Office': 'sevDesk and Lexware integration',
  'QuickBooks und Xero': 'QuickBooks and Xero sync',
  'Bevorzugt': 'Priority',
  'Persönlich, mit SLA': 'Dedicated, with SLA',
};

export function inLocale(locale: LocaleCode): (german: string) => string {
  return (german) => (locale === 'de' ? german : EN[german] ?? german);
}
