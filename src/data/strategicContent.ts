import type { LocaleCode } from '../utils/formatting';
import { CONFIRMED_INTEGRATIONS, type ConfirmedIntegration, type LiveIntegrationSlug } from './liveSite';
import { HOSTING } from './hosting';

/**
 * Phase 3A addendum (2026-11-27): Quote-to-Cash, cloud ecosystem, payment gateways,
 * accounting & DATEV, trust & compliance.
 *
 * EVIDENCE RULES (see docs/PHASE-3A-outstanding-evidence.md §8):
 * - Every public statement below is backed by one of: the MYFUNDBOX team confirmation recorded in
 *   docs/PROJECT_PROGRESS.md §3, the live myfundbox.com site (audited 2026-11-27), or the brief's
 *   own instruction (DATEV: name and business value only).
 * - Nothing here names a certification, an e-invoice format, a DATEV file format / sync method,
 *   usage metering, or a formal partnership. Tests in src/pages/strategicPages.test.ts enforce this.
 * - Items that need evidence live in the internal arrays at the bottom (never rendered).
 */

type L<T> = Record<LocaleCode, T>;

/* ------------------------------------------------------------------------------------------ */
/* Page paths                                                                                  */
/* ------------------------------------------------------------------------------------------ */

/**
 * New pages. None of them collides with a live /integrations/<slug> URL (src/data/liveSite.ts),
 * and none is a redirect target (src/data/redirects.ts maps /integrations → /integrations/payments,
 * which is deliberately NOT used here).
 */
export const STRATEGIC_PATHS = {
  quoteToCash: '/quote-to-cash',
  paymentGateways: '/integrations/payment-gateways',
  accounting: '/integrations/accounting',
  cloud: '/integrations/cloud',
  trust: '/security',
} as const;

export const DATEV_ANCHOR = 'datev';

/* ------------------------------------------------------------------------------------------ */
/* Quote-to-Cash                                                                               */
/* ------------------------------------------------------------------------------------------ */

/**
 * How each stage is handled. Only stages the team confirmed as product functionality are
 * 'native'. Quote and Contract are not documented product features, so they are shown as
 * happening in the customer's own tools.
 */
export type StageSupport = 'native' | 'nativeWithProvider' | 'integration' | 'yourTools';

export type QtcStageKey = 'quote' | 'contract' | 'subscription' | 'billing' | 'invoice' | 'payment' | 'dunning' | 'accounting';

export interface QtcStage {
  key: QtcStageKey;
  support: StageSupport;
  title: string;
  /** One line for the compact homepage flow. */
  short: string;
  /** What happens at this stage and who does it. */
  body: string;
  /** Optional scope note shown under the body (limits, "ask us", dependencies). */
  scope?: string;
}

export const SUPPORT_LABELS: L<Record<StageSupport, { label: string; short: string; legend: string }>> = {
  en: {
    native: { label: 'In MYFUNDBOX', short: 'MYFUNDBOX', legend: 'Handled in MYFUNDBOX' },
    nativeWithProvider: { label: 'MYFUNDBOX + your provider', short: '+ Provider', legend: 'Managed in MYFUNDBOX, processed by your connected payment provider' },
    integration: { label: 'Via integration', short: 'Integration', legend: 'Connected through an accounting integration' },
    yourTools: { label: 'Your existing tools', short: 'Your tools', legend: 'Happens in your sales or contract tools today' },
  },
  de: {
    native: { label: 'In MYFUNDBOX', short: 'MYFUNDBOX', legend: 'Wird in MYFUNDBOX erledigt' },
    nativeWithProvider: { label: 'MYFUNDBOX + Ihr Anbieter', short: '+ Anbieter', legend: 'In MYFUNDBOX gesteuert, von Ihrem verbundenen Zahlungsanbieter abgewickelt' },
    integration: { label: 'Per Integration', short: 'Integration', legend: 'Über eine Buchhaltungs-Integration verbunden' },
    yourTools: { label: 'Ihre bestehenden Tools', short: 'Ihre Tools', legend: 'Findet heute in Ihren Vertriebs- oder Vertragstools statt' },
  },
};

export const QTC_STAGES: L<QtcStage[]> = {
  en: [
    {
      key: 'quote',
      support: 'yourTools',
      title: 'Quote',
      short: 'Agree price and scope',
      body: 'Your team agrees plan, price and quantity with the customer in the sales tools you already use.',
      scope: 'MYFUNDBOX does not create quotes. The plans and prices you sell are set up in MYFUNDBOX, so quotes and billing stay consistent.',
    },
    {
      key: 'contract',
      support: 'yourTools',
      title: 'Contract',
      short: 'Sign the agreement',
      body: 'The agreement is signed in your existing contract or e-signature process.',
      scope: 'The agreed plan, quantity and billing interval become the subscription in the next step.',
    },
    {
      key: 'subscription',
      support: 'native',
      title: 'Subscription',
      short: 'Plans, trials, add-ons',
      body: 'Create the subscription from your plans, with trials, add-ons and coupons, and manage upgrades, downgrades and renewals.',
    },
    {
      key: 'billing',
      support: 'native',
      title: 'Billing & usage rating',
      short: 'Recurring, one-time, per quantity',
      body: 'Charge recurring and one-time amounts, and price subscriptions per quantity: users, licences, units, machines or sites.',
      scope: 'Charges follow the subscribed quantity. If you price on measured consumption, talk to our team about your model before you plan on it.',
    },
    {
      key: 'invoice',
      support: 'native',
      title: 'Invoice',
      short: 'Invoices issued automatically',
      body: 'Invoices are created for one-time and recurring charges, with tax and EU VAT handling.',
    },
    {
      key: 'payment',
      support: 'nativeWithProvider',
      title: 'Payment',
      short: 'Collected via your gateways',
      body: 'Payments are collected through the providers you connect: Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment or Stripe Invoicing. You can connect more than one.',
      scope: 'Your payment provider processes the payment. Available payment methods depend on the provider and your region.',
    },
    {
      key: 'dunning',
      support: 'native',
      title: 'Dunning',
      short: 'Failed payments retried',
      body: 'Smart Dunning retries failed card payments automatically, so failed payments are followed up without manual work.',
    },
    {
      key: 'accounting',
      support: 'integration',
      title: 'Accounting',
      short: 'Into your books',
      body: 'Billing data reaches your accounting through integrations with QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active and WISO Buhl. DATEV is coming soon.',
      scope: 'What is transferred differs by integration. We show it for your setup in a demo.',
    },
  ],
  de: [
    {
      key: 'quote',
      support: 'yourTools',
      title: 'Angebot',
      short: 'Preis und Umfang vereinbaren',
      body: 'Ihr Team vereinbart Tarif, Preis und Menge mit dem Kunden in den Vertriebstools, die Sie bereits nutzen.',
      scope: 'MYFUNDBOX erstellt keine Angebote. Die Tarife und Preise, die Sie verkaufen, sind in MYFUNDBOX angelegt, damit Angebot und Abrechnung zusammenpassen.',
    },
    {
      key: 'contract',
      support: 'yourTools',
      title: 'Vertrag',
      short: 'Vereinbarung unterzeichnen',
      body: 'Der Vertrag wird in Ihrem bestehenden Vertrags- oder E-Signatur-Prozess unterzeichnet.',
      scope: 'Vereinbarter Tarif, Menge und Abrechnungsintervall werden im nächsten Schritt zum Abonnement.',
    },
    {
      key: 'subscription',
      support: 'native',
      title: 'Abonnement',
      short: 'Tarife, Testphasen, Add-ons',
      body: 'Legen Sie das Abonnement aus Ihren Tarifen an, mit Testphasen, Add-ons und Gutscheinen, und steuern Sie Upgrades, Downgrades und Verlängerungen.',
    },
    {
      key: 'billing',
      support: 'native',
      title: 'Abrechnung & Nutzungsbewertung',
      short: 'Wiederkehrend, einmalig, pro Menge',
      body: 'Rechnen Sie wiederkehrende und einmalige Beträge ab und bepreisen Sie Abonnements nach Menge: Nutzer, Lizenzen, Einheiten, Maschinen oder Standorte.',
      scope: 'Die Beträge folgen der abonnierten Menge. Wenn Sie nach gemessenem Verbrauch abrechnen, sprechen Sie vorab mit unserem Team über Ihr Modell.',
    },
    {
      key: 'invoice',
      support: 'native',
      title: 'Rechnung',
      short: 'Rechnungen automatisch erstellt',
      body: 'Rechnungen entstehen für einmalige und wiederkehrende Beträge, mit Steuer- und EU-USt-Behandlung.',
    },
    {
      key: 'payment',
      support: 'nativeWithProvider',
      title: 'Zahlung',
      short: 'Über Ihre Zahlungsanbieter',
      body: 'Zahlungen laufen über die Anbieter, die Sie verbinden: Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment oder Stripe Invoicing. Sie können mehrere verbinden.',
      scope: 'Ihr Zahlungsanbieter wickelt die Zahlung ab. Verfügbare Zahlarten hängen von Anbieter und Region ab.',
    },
    {
      key: 'dunning',
      support: 'native',
      title: 'Mahnwesen',
      short: 'Fehlgeschlagene Zahlungen wiederholt',
      body: 'Smart Dunning wiederholt fehlgeschlagene Kartenzahlungen automatisch, sodass sie ohne manuellen Aufwand nachverfolgt werden.',
    },
    {
      key: 'accounting',
      support: 'integration',
      title: 'Buchhaltung',
      short: 'In Ihre Bücher',
      body: 'Abrechnungsdaten gelangen über Integrationen mit QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active und WISO Buhl in Ihre Buchhaltung. DATEV folgt demnächst.',
      scope: 'Was übertragen wird, unterscheidet sich je Integration. Wir zeigen es für Ihr Setup in einer Demo.',
    },
  ],
};

export const QTC_COPY: L<{
  eyebrow: string;
  heading: string;
  body: string;
  legendTitle: string;
  cta: string;
  note: string;
  pageFlowHeading: string;
  pageFlowIntro: string;
  stageLabel: string;
}> = {
  en: {
    eyebrow: 'Quote-to-Cash',
    heading: 'From agreed deal to booked revenue, with every step accounted for.',
    body: 'MYFUNDBOX runs the revenue steps after the deal is signed, from subscription to dunning, and connects to your payment providers and accounting. Each step below shows where it happens.',
    legendTitle: 'Where each step happens',
    cta: 'Explore Quote-to-Cash',
    note: 'Quote and contract happen in your own tools today. Capabilities differ by payment provider and integration.',
    pageFlowHeading: 'The revenue workflow, step by step',
    pageFlowIntro: 'Eight steps from quote to accounting. Each one is labelled with where it happens, so you can see what MYFUNDBOX does and what your other tools do.',
    stageLabel: 'Step',
  },
  de: {
    eyebrow: 'Quote-to-Cash',
    heading: 'Vom vereinbarten Deal zum gebuchten Umsatz, mit jedem Schritt im Blick.',
    body: 'MYFUNDBOX übernimmt die Umsatzschritte nach dem Vertragsabschluss, vom Abonnement bis zum Mahnwesen, und verbindet Ihre Zahlungsanbieter und Ihre Buchhaltung. Jeder Schritt zeigt, wo er stattfindet.',
    legendTitle: 'Wo jeder Schritt stattfindet',
    cta: 'Quote-to-Cash entdecken',
    note: 'Angebot und Vertrag finden heute in Ihren eigenen Tools statt. Funktionen unterscheiden sich je Zahlungsanbieter und Integration.',
    pageFlowHeading: 'Der Umsatzprozess, Schritt für Schritt',
    pageFlowIntro: 'Acht Schritte vom Angebot bis zur Buchhaltung. Jeder ist gekennzeichnet, damit Sie sehen, was MYFUNDBOX übernimmt und was Ihre anderen Tools.',
    stageLabel: 'Schritt',
  },
};

/* ------------------------------------------------------------------------------------------ */
/* Payment gateways                                                                            */
/* ------------------------------------------------------------------------------------------ */

export interface PublishedGateway {
  name: string;
  /** Old myfundbox.com integration slug, when there was one. */
  slug?: LiveIntegrationSlug;
  logoSrc?: string;
  role: L<string>;
}

const payments = (slug: LiveIntegrationSlug) => CONFIRMED_INTEGRATIONS.find((i) => i.slug === slug) as ConfirmedIntegration;

/**
 * Published as active: team-confirmed (PROJECT_PROGRESS §3) AND shown on the live site.
 */
export const PUBLISHED_GATEWAYS: PublishedGateway[] = [
  { name: 'Stripe', slug: 'stripe', logoSrc: payments('stripe').logoSrc, role: { en: 'Cards and local payment methods', de: 'Karten und lokale Zahlarten' } },
  { name: 'GoCardless', slug: 'gocardless', logoSrc: payments('gocardless').logoSrc, role: { en: 'Direct debit', de: 'Lastschrift' } },
  { name: 'Mollie', slug: 'mollie', logoSrc: payments('mollie').logoSrc, role: { en: 'European payment methods', de: 'Europäische Zahlarten' } },
  { name: 'PayPal', slug: 'paypal', logoSrc: payments('paypal').logoSrc, role: { en: 'PayPal payments', de: 'PayPal-Zahlungen' } },
  { name: 'Checkout.com', slug: 'Checkout', logoSrc: payments('Checkout').logoSrc, role: { en: 'Card payments', de: 'Kartenzahlungen' } },
  { name: 'Adyen', role: { en: 'Global payment platform', de: 'Globale Zahlungsplattform' } },
  { name: '2Checkout', role: { en: 'Global online payments', de: 'Globale Online-Zahlungen' } },
  { name: 'Razorpay', role: { en: 'Payments in India', de: 'Zahlungen in Indien' } },
  { name: 'Payrexx', role: { en: 'Payments in Switzerland and Europe', de: 'Zahlungen in der Schweiz und Europa' } },
  { name: 'Micropayment', role: { en: 'Payment provider, Germany', de: 'Zahlungsanbieter, Deutschland' } },
  { name: 'Stripe Invoicing', role: { en: 'Invoices paid through Stripe', de: 'Rechnungen über Stripe bezahlen' } },
];

/** Payment methods named on the live site (offered through the connected providers). */
export const PAYMENT_METHODS: L<string[]> = {
  en: ['Card', 'SEPA Direct Debit', 'iDEAL', 'ACH', 'Bank transfer', 'Open banking'],
  de: ['Karte', 'SEPA-Lastschrift', 'iDEAL', 'ACH', 'Überweisung', 'Open Banking'],
};

/**
 * Payment-gateways assurance strip (2026-12-10). The team confirmed these three features apply to
 * subscription customers too (first written for donations). Rewritten for subscription billing:
 * - Zero escrow: payments go from the customer's own connected provider to their own account.
 * - The donation-receipt tile (§ 50 EStDV) becomes automatic ZUGFeRD/XRechnung e-invoices, the
 *   subscription equivalent (brief §5 facts). No donation wording on this site (brief §1).
 * - The GDPR tile states only confirmed facts: Frankfurt storage and the DPA (brief §9). No
 *   Art. 9 (donor/religious data) reference and no "highest standard" superlative.
 */
// TODO(confirm): BaFin reference for zero escrow (regulatory claim). Shown only when this is true.
export const SHOW_BAFIN_REFERENCE = false;

export interface GatewayAssurance {
  key: 'escrow' | 'einvoice' | 'gdpr';
  title: string;
  body: string;
}

export const GATEWAY_ASSURANCES: L<{ label: string; bafin: string; items: GatewayAssurance[] }> = {
  de: {
    label: 'Zahlungen, Rechnungen und Datenschutz',
    bafin: '(BaFin)',
    items: [
      {
        key: 'escrow',
        title: 'Ohne Treuhandkonto',
        body: 'Zahlungen fließen über Ihren angebundenen Zahlungsanbieter direkt auf Ihr eigenes Konto. Kein Treuhandkonto, kein Insolvenzrisiko.',
      },
      {
        key: 'einvoice',
        title: 'E-Rechnungen automatisch',
        body: 'ZUGFeRD- und XRechnung-Rechnungen werden automatisch erstellt und gegen EN 16931 validiert.',
      },
      {
        key: 'gdpr',
        title: 'DSGVO-Datenschutz',
        body: `${HOSTING.sentence.de} Ein Auftragsverarbeitungsvertrag steht bereit.`,
      },
    ],
  },
  en: {
    label: 'Payments, invoices and data protection',
    bafin: '(BaFin)',
    items: [
      {
        key: 'escrow',
        title: 'Zero escrow',
        body: 'Payments go through your connected payment provider straight to your own account. No escrow account and no insolvency risk.',
      },
      {
        key: 'einvoice',
        title: 'Automatic e-invoices',
        body: 'ZUGFeRD and XRechnung invoices are issued automatically and validated against EN 16931.',
      },
      {
        key: 'gdpr',
        title: 'GDPR data protection',
        body: `${HOSTING.sentence.en} A data processing agreement (DPA) is available.`,
      },
    ],
  },
};

export const GATEWAYS_COPY: L<{
  listHeading: string;
  listIntro: string;
  pageLink: string;
  noPage: string;
  methodsHeading: string;
  methodsIntro: string;
  multiHeading: string;
  multiBody: string;
  otherHeading: string;
  otherBody: string;
  otherCta: string;
  note: string;
}> = {
  en: {
    listHeading: 'Payment gateways you can connect',
    listIntro: 'Connect one provider or several, and manage them from one place in MYFUNDBOX.',
    pageLink: 'Integration details',
    noPage: 'Details on request',
    methodsHeading: 'Payment methods through your providers',
    methodsIntro: 'Offer the methods your customers prefer. Each method is provided by a connected payment provider.',
    multiHeading: 'Several gateways, one billing system',
    multiBody: 'Subscriptions, invoices and failed-payment follow-up stay in MYFUNDBOX, whichever provider collects the payment.',
    otherHeading: 'Using another provider?',
    otherBody: 'Our integration directory lists further providers. Ask our team whether yours is available for your region and plan before you rely on it.',
    otherCta: 'Ask about a provider',
    note: 'Payments are processed by your payment provider. Available methods, currencies and authentication depend on the provider, your region and your configuration. Integrations are not official partnerships unless stated.',
  },
  de: {
    listHeading: 'Zahlungsanbieter, die Sie verbinden können',
    listIntro: 'Verbinden Sie einen Anbieter oder mehrere und steuern Sie alle an einem Ort in MYFUNDBOX.',
    pageLink: 'Details zur Integration',
    noPage: 'Details auf Anfrage',
    methodsHeading: 'Zahlarten über Ihre Anbieter',
    methodsIntro: 'Bieten Sie die Zahlarten an, die Ihre Kunden bevorzugen. Jede Zahlart stellt ein verbundener Zahlungsanbieter bereit.',
    multiHeading: 'Mehrere Anbieter, ein Abrechnungssystem',
    multiBody: 'Abonnements, Rechnungen und die Nachverfolgung fehlgeschlagener Zahlungen bleiben in MYFUNDBOX, egal welcher Anbieter die Zahlung einzieht.',
    otherHeading: 'Sie nutzen einen anderen Anbieter?',
    otherBody: 'Unser Integrationsverzeichnis listet weitere Anbieter. Fragen Sie unser Team, ob Ihrer für Ihre Region und Ihren Tarif verfügbar ist, bevor Sie damit planen.',
    otherCta: 'Nach einem Anbieter fragen',
    note: 'Zahlungen wickelt Ihr Zahlungsanbieter ab. Verfügbare Zahlarten, Währungen und Authentifizierung hängen von Anbieter, Region und Konfiguration ab. Integrationen sind keine offiziellen Partnerschaften, sofern nicht angegeben.',
  },
};

/* ------------------------------------------------------------------------------------------ */
/* Accounting & DATEV                                                                          */
/* ------------------------------------------------------------------------------------------ */

export const ACCOUNTING_SLUGS: LiveIntegrationSlug[] = ['quickbooks', 'xero', 'sevdesk', 'lexware-office', 'zoho-books', 'freshbooks', 'papierkram'];
export const TAX_AUTOMATION_SLUGS: LiveIntegrationSlug[] = ['avalara', 'zapier'];

/**
 * DATEV: COMING SOON (MYFUNDBOX team, 2026-12-03). Every mention says so. The copy names DATEV and its
 * business value only. It must NOT state a file format, an export/API/sync method, what data
 * is transferred, or an official DATEV partnership until the product team provides evidence.
 */
export const DATEV_COPY: L<{
  eyebrow: string;
  heading: string;
  body: string;
  valueHeading: string;
  values: { title: string; body: string }[];
  workflowHeading: string;
  workflow: { title: string; body: string; support: StageSupport }[];
  detailHeading: string;
  detailBody: string;
  detailCta: string;
}> = {
  en: {
    eyebrow: 'DATEV',
    heading: 'DATEV integration: coming soon.',
    body: 'Many businesses in Germany keep their books with a tax adviser who works in DATEV. A DATEV integration for MYFUNDBOX is coming soon, so your subscription billing will fit the accounting process you already have. Until then, paid invoices go to Lexware Office, sevdesk, QuickBooks, Xero, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active or WISO Buhl.',
    valueHeading: 'What it will mean for you',
    values: [
      { title: 'Keep your tax adviser’s process', body: 'Your adviser keeps working in DATEV. You keep billing in MYFUNDBOX.' },
      { title: 'Less re-typing', body: 'Billing data does not have to be copied into accounting by hand.' },
      { title: 'One source for billing', body: 'Subscriptions, invoices and payments stay in one system before they reach your books.' },
    ],
    workflowHeading: 'How the work will be split',
    workflow: [
      { title: 'Bill in MYFUNDBOX', body: 'Subscriptions, invoices and payment follow-up.', support: 'native' },
      { title: 'Hand over to accounting', body: 'Through the DATEV integration, coming soon.', support: 'integration' },
      { title: 'Book in DATEV', body: 'You or your tax adviser complete the bookkeeping.', support: 'yourTools' },
    ],
    detailHeading: 'Want to hear when DATEV is ready?',
    detailBody: 'Tell us in a demo that you work with DATEV, and we will keep you and your tax adviser up to date on the release.',
    detailCta: 'Book a demo',
  },
  de: {
    eyebrow: 'DATEV',
    heading: 'DATEV-Integration: demnächst verfügbar.',
    body: 'Viele Unternehmen in Deutschland buchen mit einer Steuerkanzlei, die in DATEV arbeitet. Eine DATEV-Integration für MYFUNDBOX kommt demnächst, damit Ihre Abo-Abrechnung zum bestehenden Buchhaltungsprozess passt. Bis dahin gehen bezahlte Rechnungen an Lexware Office, sevdesk, QuickBooks, Xero, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active oder WISO Buhl.',
    valueHeading: 'Was das für Sie bedeuten wird',
    values: [
      { title: 'Prozess der Steuerkanzlei bleibt', body: 'Ihre Kanzlei arbeitet weiter in DATEV. Sie rechnen weiter in MYFUNDBOX ab.' },
      { title: 'Weniger Abtippen', body: 'Abrechnungsdaten müssen nicht von Hand in die Buchhaltung übertragen werden.' },
      { title: 'Eine Quelle für die Abrechnung', body: 'Abonnements, Rechnungen und Zahlungen bleiben in einem System, bevor sie in Ihre Bücher gelangen.' },
    ],
    workflowHeading: 'Wie die Arbeit aufgeteilt sein wird',
    workflow: [
      { title: 'In MYFUNDBOX abrechnen', body: 'Abonnements, Rechnungen und Zahlungsnachverfolgung.', support: 'native' },
      { title: 'An die Buchhaltung übergeben', body: 'Über die DATEV-Integration, demnächst verfügbar.', support: 'integration' },
      { title: 'In DATEV buchen', body: 'Sie oder Ihre Steuerkanzlei schließen die Buchhaltung ab.', support: 'yourTools' },
    ],
    detailHeading: 'Informiert werden, wenn DATEV verfügbar ist?',
    detailBody: 'Sagen Sie uns in einer Demo, dass Sie mit DATEV arbeiten, dann halten wir Sie und Ihre Steuerkanzlei über den Start auf dem Laufenden.',
    detailCta: 'Demo buchen',
  },
};

export const ACCOUNTING_COPY: L<{
  listHeading: string;
  listIntro: string;
  taxHeading: string;
  pageLink: string;
  note: string;
}> = {
  en: {
    listHeading: 'Accounting software',
    listIntro: 'Connect the accounting tool your finance team already uses.',
    taxHeading: 'Tax and automation',
    pageLink: 'Integration details',
    note: 'What each integration transfers differs by tool. Integrations are not official partnerships unless stated.',
  },
  de: {
    listHeading: 'Buchhaltungssoftware',
    listIntro: 'Verbinden Sie die Buchhaltungssoftware, die Ihr Finanzteam bereits nutzt.',
    taxHeading: 'Steuern und Automatisierung',
    pageLink: 'Details zur Integration',
    note: 'Was jede Integration überträgt, unterscheidet sich je Tool. Integrationen sind keine offiziellen Partnerschaften, sofern nicht angegeben.',
  },
};

/* ------------------------------------------------------------------------------------------ */
/* Cloud ecosystem                                                                             */
/* ------------------------------------------------------------------------------------------ */

export type CloudRelationship = 'hosting' | 'marketplace' | 'technical' | 'partnership';

export interface CloudProvider {
  name: string;
  logoSrc: string;
  /** Relationships with evidence. Anything not listed is not claimed. */
  relationships: CloudRelationship[];
  summary: L<string>;
  detail: L<string>;
}

/**
 * - Google Cloud: team-confirmed (PROJECT_PROGRESS §3); the live site shows the Google Cloud
 *   logo with "Data stored in Frankfurt, EU" on every page (audited 2026-11-27).
 * - Microsoft Azure: team-confirmed; Azure Marketplace listing recorded on the live site on
 *   2026-11-19. On 2026-11-27 the live site no longer mentions Azure and the marketplace search
 *   returned HTTP 403, so the listing URL is still needed (evidence checklist §8). No link is
 *   published until then.
 * - No formal partnership with either provider is claimed.
 */
export const CLOUD_PROVIDERS: CloudProvider[] = [
  {
    name: 'Google Cloud',
    logoSrc: '/assets/integrations/googlecloud.png',
    relationships: ['hosting'],
    summary: { en: 'Cloud hosting · Frankfurt, EU', de: 'Cloud-Hosting · Frankfurt, EU' },
    detail: {
      en: HOSTING.sentence.en,
      de: HOSTING.sentence.de,
    },
  },
  {
    name: 'Microsoft Azure',
    logoSrc: '/assets/integrations/azure.svg',
    relationships: ['marketplace'],
    summary: { en: 'Azure Marketplace', de: 'Azure Marketplace' },
    detail: {
      en: 'MYFUNDBOX is available on Microsoft Azure Marketplace, for organisations that discover and buy software through Microsoft.',
      de: 'MYFUNDBOX ist im Microsoft Azure Marketplace verfügbar, für Organisationen, die Software über Microsoft finden und beziehen.',
    },
  },
];

export const CLOUD_COPY: L<{
  eyebrow: string;
  heading: string;
  body: string;
  matrixHeading: string;
  matrixIntro: string;
  provider: string;
  columns: Record<CloudRelationship, { label: string; meaning: string }>;
  yes: string;
  notClaimed: string;
  legend: string;
  dataHeading: string;
  dataBody: string;
  homeCta: string;
}> = {
  en: {
    eyebrow: 'Cloud ecosystem',
    heading: 'Hosted in the EU, available where you buy software.',
    body: 'MYFUNDBOX works with two cloud providers in different ways. This page says exactly which relationship applies to each.',
    matrixHeading: 'Which relationship applies',
    matrixIntro: 'Cloud relationships mean different things. We list each type separately and mark only what applies.',
    provider: 'Provider',
    columns: {
      hosting: { label: 'Cloud hosting', meaning: 'MYFUNDBOX runs on this provider’s infrastructure.' },
      marketplace: { label: 'Marketplace availability', meaning: 'MYFUNDBOX can be found and bought through this provider’s marketplace.' },
      technical: { label: 'Technical integration', meaning: 'MYFUNDBOX connects to this provider’s services for your data or workflows.' },
      partnership: { label: 'Formal partnership', meaning: 'A partner programme status awarded by the provider.' },
    },
    yes: 'Yes',
    notClaimed: 'Not claimed',
    legend: '“Not claimed” means we do not state this relationship on our website.',
    dataHeading: 'Where your data is stored',
    dataBody: HOSTING.sentence.en,
    homeCta: 'Explore the cloud ecosystem',
  },
  de: {
    eyebrow: 'Cloud-Ökosystem',
    heading: 'In der EU gehostet, verfügbar, wo Sie Software beziehen.',
    body: 'MYFUNDBOX arbeitet auf unterschiedliche Weise mit zwei Cloud-Anbietern. Diese Seite zeigt genau, welche Beziehung jeweils besteht.',
    matrixHeading: 'Welche Beziehung besteht',
    matrixIntro: 'Cloud-Beziehungen bedeuten Unterschiedliches. Wir führen jede Art einzeln auf und kennzeichnen nur, was zutrifft.',
    provider: 'Anbieter',
    columns: {
      hosting: { label: 'Cloud-Hosting', meaning: 'MYFUNDBOX läuft auf der Infrastruktur dieses Anbieters.' },
      marketplace: { label: 'Marketplace-Verfügbarkeit', meaning: 'MYFUNDBOX ist über den Marketplace dieses Anbieters auffindbar und beziehbar.' },
      technical: { label: 'Technische Integration', meaning: 'MYFUNDBOX verbindet sich mit Diensten dieses Anbieters für Ihre Daten oder Abläufe.' },
      partnership: { label: 'Formelle Partnerschaft', meaning: 'Ein vom Anbieter verliehener Partnerstatus.' },
    },
    yes: 'Ja',
    notClaimed: 'Nicht beansprucht',
    legend: '„Nicht beansprucht“ bedeutet, dass wir diese Beziehung auf unserer Website nicht angeben.',
    dataHeading: 'Wo Ihre Daten gespeichert werden',
    dataBody: HOSTING.sentence.de,
    homeCta: 'Cloud-Ökosystem entdecken',
  },
};

/* ------------------------------------------------------------------------------------------ */
/* Trust & compliance                                                                          */
/* ------------------------------------------------------------------------------------------ */

export type TrustGroupKey = 'certifications' | 'practices' | 'security' | 'technical';

export interface TrustGroup {
  key: TrustGroupKey;
  title: string;
  intro: string;
  items: { title: string; body: string }[];
}

/**
 * Four separate groups, as the brief requires. "certifications" deliberately lists none:
 * the live site claims PCI DSS Level 1 and GDPR compliance, but no certificate or attestation
 * has been provided (evidence checklist §8). Everything listed is team-confirmed or shown on the
 * live site as a fact (data location).
 */
export const TRUST_GROUPS: L<TrustGroup[]> = {
  en: [
    {
      key: 'certifications',
      title: 'Certifications & attestations',
      intro: 'Formal certificates and audit reports issued by an independent body.',
      items: [
        {
          title: 'Published only with the document',
          body: 'We list a certification here once its certificate or attestation report can be shared. If your procurement process needs one, ask our team for the current status.',
        },
      ],
    },
    {
      key: 'practices',
      title: 'Compliance practices',
      intro: 'How we handle data and privacy obligations.',
      items: [
        { title: 'EU data storage', body: 'Data is stored in Frankfurt, in the EU.' },
        { title: 'Privacy and data processing terms', body: 'Our privacy policy and data processing agreement are published on our legal pages.' },
      ],
    },
    {
      key: 'security',
      title: 'Security features',
      intro: 'Protection built into how your team signs in and how your customers pay.',
      items: [
        { title: 'Two-factor authentication', body: 'An extra verification step when signing in.' },
        { title: '3D Secure', body: 'Cardholder authentication for card payments, where your payment provider and the card issuer support it.' },
      ],
    },
    {
      key: 'technical',
      title: 'Technical capabilities',
      intro: 'How the platform and payments are set up.',
      items: [
        { title: 'Payments processed by your provider', body: 'Card and bank payments are processed by the payment provider you connect, such as Stripe, GoCardless, Mollie, PayPal or Checkout.com.' },
        { title: 'Cloud hosting', body: 'MYFUNDBOX runs on Google Cloud.' },
      ],
    },
  ],
  de: [
    {
      key: 'certifications',
      title: 'Zertifizierungen & Testate',
      intro: 'Formelle Zertifikate und Prüfberichte einer unabhängigen Stelle.',
      items: [
        {
          title: 'Nur mit dem Dokument veröffentlicht',
          body: 'Wir führen eine Zertifizierung hier auf, sobald Zertifikat oder Prüfbericht geteilt werden kann. Wenn Ihr Einkaufsprozess eine benötigt, fragen Sie unser Team nach dem aktuellen Stand.',
        },
      ],
    },
    {
      key: 'practices',
      title: 'Compliance-Praktiken',
      intro: 'Wie wir mit Daten- und Datenschutzpflichten umgehen.',
      items: [
        { title: 'Datenspeicherung in der EU', body: 'Daten werden in Frankfurt in der EU gespeichert.' },
        { title: 'Datenschutz- und AV-Bedingungen', body: 'Datenschutzerklärung und Auftragsverarbeitungsvertrag sind auf unseren Rechtsseiten veröffentlicht.' },
      ],
    },
    {
      key: 'security',
      title: 'Sicherheitsfunktionen',
      intro: 'Schutz bei der Anmeldung Ihres Teams und beim Bezahlen Ihrer Kunden.',
      items: [
        { title: 'Zwei-Faktor-Authentifizierung', body: 'Ein zusätzlicher Bestätigungsschritt bei der Anmeldung.' },
        { title: '3D Secure', body: 'Karteninhaber-Authentifizierung bei Kartenzahlungen, sofern Zahlungsanbieter und kartenausgebende Bank sie unterstützen.' },
      ],
    },
    {
      key: 'technical',
      title: 'Technische Merkmale',
      intro: 'Wie Plattform und Zahlungen aufgebaut sind.',
      items: [
        { title: 'Zahlungen über Ihren Anbieter', body: 'Karten- und Bankzahlungen wickelt der Zahlungsanbieter ab, den Sie verbinden, etwa Stripe, GoCardless, Mollie, PayPal oder Checkout.com.' },
        { title: 'Cloud-Hosting', body: 'MYFUNDBOX läuft auf Google Cloud.' },
      ],
    },
  ],
};

export const TRUST_COPY: L<{
  groupsHeading: string;
  groupsIntro: string;
  questionsHeading: string;
  questionsBody: string;
  questionsCta: string;
  legalPrivacy: string;
  legalDpa: string;
  homeCta: string;
}> = {
  en: {
    groupsHeading: 'Four different things, kept apart',
    groupsIntro: 'A certification, a compliance practice, a security feature and a technical capability are not the same. We list them separately, so you know exactly what each statement means.',
    questionsHeading: 'Security review or procurement questionnaire?',
    questionsBody: 'Send us your questions. We answer from what we can document.',
    questionsCta: 'Contact our team',
    legalPrivacy: 'Privacy policy',
    legalDpa: 'Data processing agreement',
    homeCta: 'Trust & compliance',
  },
  de: {
    groupsHeading: 'Vier verschiedene Dinge, sauber getrennt',
    groupsIntro: 'Eine Zertifizierung, eine Compliance-Praxis, eine Sicherheitsfunktion und ein technisches Merkmal sind nicht dasselbe. Wir führen sie getrennt auf, damit klar ist, was jede Aussage bedeutet.',
    questionsHeading: 'Sicherheitsprüfung oder Einkaufsfragebogen?',
    questionsBody: 'Senden Sie uns Ihre Fragen. Wir antworten auf Basis dessen, was wir belegen können.',
    questionsCta: 'Team kontaktieren',
    legalPrivacy: 'Datenschutzerklärung',
    legalDpa: 'Auftragsverarbeitungsvertrag',
    homeCta: 'Vertrauen & Compliance',
  },
};

/* ------------------------------------------------------------------------------------------ */
/* Homepage hub (integration directory categories)                                             */
/* ------------------------------------------------------------------------------------------ */

export type HubKey = 'gateways' | 'accounting' | 'cloud';

export const HUB_COPY: L<{ heading: string; items: Record<HubKey, { title: string; body: string }> }> = {
  en: {
    heading: 'Browse by category',
    items: {
      gateways: { title: 'Payment gateways', body: 'Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment, Stripe Invoicing' },
      accounting: { title: 'Accounting', body: 'QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active, WISO Buhl. DATEV coming soon' },
      cloud: { title: 'Cloud ecosystem', body: 'Google Cloud hosting · Azure Marketplace' },
    },
  },
  de: {
    heading: 'Nach Kategorie',
    items: {
      gateways: { title: 'Zahlungsanbieter', body: 'Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment, Stripe Invoicing' },
      accounting: { title: 'Buchhaltung', body: 'QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active, WISO Buhl. DATEV demnächst' },
      cloud: { title: 'Cloud-Ökosystem', body: 'Google Cloud Hosting · Azure Marketplace' },
    },
  },
};

export const SHARED_COPY: L<{ faqHeading: string; faqIntro: string; ctaHeading: string; ctaBody: string; getStarted: string; bookDemo: string }> = {
  en: {
    faqHeading: 'Frequently asked questions',
    faqIntro: 'Short, direct answers to the questions we hear most often.',
    ctaHeading: 'See it with your own setup',
    ctaBody: 'Start free, or book a demo and we will walk through your billing, payments and accounting.',
    getStarted: 'Start for free',
    bookDemo: 'Book a Demo',
  },
  de: {
    faqHeading: 'Häufige Fragen',
    faqIntro: 'Kurze, direkte Antworten auf die Fragen, die wir am häufigsten hören.',
    ctaHeading: 'Mit Ihrem eigenen Setup ansehen',
    ctaBody: 'Starten Sie kostenlos oder buchen Sie eine Demo, und wir gehen Abrechnung, Zahlungen und Buchhaltung mit Ihnen durch.',
    getStarted: 'Kostenlos starten',
    bookDemo: 'Demo buchen',
  },
};

/* ------------------------------------------------------------------------------------------ */
/* Further reading: blog posts shown at the end of the integration hubs                         */
/* ------------------------------------------------------------------------------------------ */

/**
 * Blog slugs (content/blog/en) per hub. Only posts about team-confirmed integrations, and only
 * posts without claims the truth rules block (certifications, currency counts, "trusted by").
 * German hubs show the same English posts until German posts exist.
 */
export const INTEGRATION_READING: Partial<Record<(typeof STRATEGIC_PATHS)[keyof typeof STRATEGIC_PATHS], string[]>> = {
  '/integrations/accounting': [
    'the-secret-to-error-free-saas-accounting-myfundbox-quickbooks-explained',
    'real-time-reconciliation-how-to-sync-billing-with-xero-like-a-pro',
    'german-saas-compliance-made-simple-myfundbox-sevdesk-strategy',
    'why-growing-startups-choose-myfundbox-lexware-office-for-smarter-finance',
    'from-billing-to-books-how-myfundbox-syncs-with-zoho-books-in-real-time',
    'the-hidden-power-of-connecting-myfundbox-with-freshbooks',
    'from-chaos-to-clarity-connecting-myfundbox-with-papierkram-for-saas-accounting',
    'the-10m-arr-trap-why-stripe-xero-break-at-scale',
    'scaling-saas-in-2026-why-your-accounting-integration-matters-more-than-ever',
  ],
  '/integrations/payment-gateways': [
    'why-do-saas-businesses-need-subscription-billing-with-multiple-payment-gateways',
    'stripe-vs-mollie-for-saas-features-pricing-and-the-right-choice-for-scalable-subscription-businesses',
    'how-to-choose-the-best-payment-gateway-for-your-subscription-billing-business',
  ],
};

/** German version of a further-reading post, where one exists (English slug → German slug). */
export const INTEGRATION_READING_DE: Record<string, string> = {
  'the-secret-to-error-free-saas-accounting-myfundbox-quickbooks-explained': 'das-geheimnis-fur-fehlerfreie-saas-buchhaltung-myfundbox-quickbooks-erklart',
  'real-time-reconciliation-how-to-sync-billing-with-xero-like-a-pro': 'echtzeit-abgleich-so-synchronisieren-sie-die-abrechnung-mit-xero-wie-ein-profi',
  'german-saas-compliance-made-simple-myfundbox-sevdesk-strategy': 'deutsche-saas-compliance-leicht-gemacht-die-strategie-von-myfundbox-sevdesk',
  'why-growing-startups-choose-myfundbox-lexware-office-for-smarter-finance': 'warum-wachsende-startups-auf-myfundbox-lexware-office-fur-smartere-finanzen-setzen',
  'from-billing-to-books-how-myfundbox-syncs-with-zoho-books-in-real-time': 'von-der-abrechnung-zur-buchhaltung-so-synchronisiert-myfundbox-mit-zoho-books-in-echtzeit',
  'the-hidden-power-of-connecting-myfundbox-with-freshbooks': 'die-verborgene-starke-der-vernetzung-myfundbox-mit-freshbooks',
  'from-chaos-to-clarity-connecting-myfundbox-with-papierkram-for-saas-accounting': 'vom-chaos-zur-klarheit-wie-die-verknupfung-von-myfundbox-und-papierkram-die-saas-buchhaltung-revolutioniert',
  'the-10m-arr-trap-why-stripe-xero-break-at-scale': 'die-reconciliation-lucke-warum-ihre-stripe-zu-xero-anbindung-bei-10-mio-arr-scheitern-wird',
  'scaling-saas-in-2026-why-your-accounting-integration-matters-more-than-ever': 'saas-skalierung-2026-warum-ihre-buchhaltungs-integration-wichtiger-ist-als-je-zuvor',
  'why-do-saas-businesses-need-subscription-billing-with-multiple-payment-gateways': 'warum-saas-unternehmen-abonnementabrechnung-mit-mehreren-zahlungsanbietern-benotigen',
};

export const READING_COPY: L<{ heading: string; intro: string; englishNote: string; viewAll: string }> = {
  en: {
    heading: 'Further reading',
    intro: 'Articles from our blog on the tools on this page.',
    englishNote: '',
    viewAll: 'All blog articles',
  },
  de: {
    heading: 'Weiterlesen',
    intro: 'Artikel aus unserem Blog zu den Tools auf dieser Seite.',
    englishNote: ' Einige Artikel gibt es bisher nur auf Englisch.',
    viewAll: 'Alle Blogartikel',
  },
};

/* ------------------------------------------------------------------------------------------ */
/* INTERNAL ONLY (never rendered): providers awaiting status confirmation                      */
/* ------------------------------------------------------------------------------------------ */

/**
 * Payment providers that have a live myfundbox.com page but are NOT team-confirmed. The live
 * pages give no availability status, and the live directory has a "Coming Soon" tab that cannot
 * be mapped to cards. Do not publish them as active until the team confirms each one.
 */
export const PENDING_PAYMENT_PROVIDERS: { name: string; slug: LiveIntegrationSlug; liveWording: string }[] = [
  { name: 'Adyen', slug: 'adyen', liveWording: '"fully synced with MYFUNDBOX"' },
  { name: 'Razorpay', slug: 'razorpay', liveWording: '"MYFUNDBOX + Razorpay = stress-free payments and smarter billing."' },
  { name: 'Payrexx', slug: 'payrexx', liveWording: '"Flexible Payments. Frictionless Checkout."' },
  { name: '2Checkout', slug: '2checkout', liveWording: '"Global Payments Without Borders"' },
  { name: 'Micropayment', slug: 'micropayment', liveWording: '"Flexible Payments, Built for Growth"; setup-guide link is "#"' },
  { name: 'Stripe Invoicing', slug: 'stripe-invoicing', liveWording: '"Automate invoice creation and payments with Stripe Invoicing via MYFUNDBOX."' },
];
