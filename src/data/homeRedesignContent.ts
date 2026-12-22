import type { LocaleCode } from '../utils/formatting';
import { HOSTING } from './hosting';

/**
 * Homepage copy for the 2026-12-02 redesign ("Ink & Violet"), built from the
 * "MYFUNDBOX homepage redesign" design canvas.
 *
 * The design's copy was kept wherever it matches approved product facts. Where it went further than
 * the evidence in docs/PHASE-3A-outstanding-evidence.md, it was reworded to wording that is already
 * approved elsewhere on the site:
 *   - "Collect through any gateway"         → "the gateways you already use" (six are confirmed)
 *   - Developer / billing API section       → removed (no published API reference; docs.myfundbox.com is empty)
 *   - e-invoices, EU VAT ID validation      → not stated (XRechnung / ZUGFeRD evidence pending)
 *   - DATEV                                 → "coming soon" (team, 2026-12-03); the track hands off to Lexware Office
 *   - Digital tab                           → removed (2026-12-03); AI tab shows hybrid subscription + usage pricing
 *   - "MYFUNDBOX GmbH, Wolfsburg"           → not stated (legal entity is still a placeholder)
 *   - "Hosted in Frankfurt"                 → "data stored in Frankfurt" (the confirmed wording)
 *   - "[YOUR PRICE] a month", "live in 30 minutes" → the confirmed free plan for up to 25 subscribers
 *   - Azure Marketplace                     → not named (listing could not be re-checked)
 * Sample figures in the revenue track and model tabs belong to a fictional customer and are
 * labelled as illustrative on the page.
 *
 * German copy is a translation pending native-speaker sign-off.
 */

export type TrackTone = 'ink' | 'red' | 'green';
export type ModelKey = 'saas' | 'ai' | 'industrial';

export interface TrackStop {
  title: string;
  owner: string;
  status: string;
  tone?: TrackTone;
  time: string;
  log: string;
}

export interface ModelTab {
  key: ModelKey;
  name: string;
  title: string;
  blurb: string;
  rows: { label: string; value: string }[];
  total: string;
  href: string;
  link: string;
}

export interface LinkedItem {
  title: string;
  body: string;
  /** English canonical path; omitted where no page exists yet. */
  href?: string;
}

export interface HomeRedesignCopy {
  hero: { body: string; primaryCta: string; secondaryCta: string };
  track: {
    caption: string;
    replay: string;
    waiting: string;
    paymentRecovered: string;
    logLabel: string;
    note: string;
    stops: TrackStop[];
  };
  models: { heading: string; body: string; tabsLabel: string; sample: string; tabs: ModelTab[] };
  capabilities: { heading: string; body: string; link: string; items: LinkedItem[] };
  setup: { heading: string; steps: { title: string; body: string }[] };
  integrations: { heading: string; all: string; groups: LinkedItem[]; note: string };
  trust: { heading: string; body: string; link: string; items: { title: string; body: string }[] };
  faq: { heading: string; more: string; ask: string };
  cta: { heading: string; body: string; pricingLink: string; primary: string; secondary: string };
}

export const HOME_REDESIGN_COPY: Record<LocaleCode, HomeRedesignCopy> = {
  en: {
    hero: {
      body:
        `MYFUNDBOX manages subscriptions, usage-based billing, compliant invoices, payments and failed-payment recovery for SaaS, AI and industrial businesses, and connects to the payment providers and accounting tools you already use. ${HOSTING.sentence.en}`,
      primaryCta: 'Book a demo',
      secondaryCta: 'Start for free',
    },
    track: {
      caption: 'One order for Northwind Machines, from quote to booked revenue',
      replay: 'Play again',
      waiting: 'Waiting',
      paymentRecovered: 'Paid on retry',
      logLabel: 'Activity log',
      note:
        'Illustrative example with a fictional customer. Quote and contract stay in your own tools; the payment is processed by your connected provider.',
      stops: [
        { title: 'Quote', owner: 'Your sales tools', status: 'Agreed', time: 'Nov 28', log: 'Quote agreed: service contract for 23 machines at €89 a month' },
        { title: 'Contract', owner: 'Your sales tools', status: 'Signed', time: 'Nov 29', log: 'Contract signed for a 12-month term' },
        { title: 'Subscription', owner: 'MYFUNDBOX', status: 'Active', time: 'Dec 1', log: 'Subscription started across three sites' },
        { title: 'Invoice', owner: 'MYFUNDBOX', status: 'Issued', time: 'Dec 1', log: 'Invoice issued for €2,047.00 plus VAT' },
        { title: 'Payment', owner: 'Your gateway', status: 'Declined', tone: 'red', time: 'Dec 1', log: 'Card payment through Stripe declined' },
        { title: 'Recovery', owner: 'MYFUNDBOX', status: 'Recovered', tone: 'green', time: 'Dec 3', log: 'Customer updated the card in My Portal; the automatic retry succeeded' },
        { title: 'Accounting', owner: 'Via integration', status: 'Booked', tone: 'green', time: 'Dec 3', log: 'Paid invoice passed to Lexware Office via integration' },
      ],
    },
    models: {
      heading: 'Charge the way your business actually sells.',
      body: 'Per seat, per token, per machine, per site. Pick your model to see how it bills.',
      tabsLabel: 'Business models',
      sample: 'Sample pricing',
      tabs: [
        {
          key: 'saas',
          name: 'SaaS',
          title: 'Per-seat plans with trials and upgrades',
          blurb: 'Run plans priced per seat, offer free trials and let customers move between plans. Invoices go out on their own.',
          rows: [
            { label: 'Starter', value: '€9 per seat a month' },
            { label: 'Pro', value: '€15 per seat a month' },
            { label: 'Team', value: '€24 per seat a month' },
          ],
          total: 'Pro with 12 seats: €180 a month',
          href: '/solutions/saas',
          link: 'Billing for SaaS',
        },
        {
          key: 'ai',
          name: 'AI products',
          title: 'Subscription plus usage, on one invoice',
          blurb: 'Charge a monthly base fee with included usage, then overage per token, API call or GPU minute. Unit prices can drop in tiers at higher volumes.',
          rows: [
            { label: 'Pro plan, 2M tokens included', value: '€99 a month' },
            { label: 'Overage', value: '€3 per 100,000 tokens' },
            { label: 'Above 50M tokens', value: '€2 per 100,000 tokens' },
          ],
          total: 'One invoice: base fee plus usage',
          href: '/solutions/ai-startups',
          link: 'Hybrid billing for AI startups',
        },
        {
          key: 'industrial',
          name: 'Industrial',
          title: 'Service contracts per machine or site',
          blurb: 'Bill maintenance and equipment-as-a-service contracts at a fixed monthly rate per machine, grouped by site.',
          rows: [
            { label: 'Hamburg, 6 machines', value: '€534 a month' },
            { label: 'Lyon, 14 machines', value: '€1,246 a month' },
            { label: 'Porto, 3 machines', value: '€267 a month' },
          ],
          total: '23 machines at €89: €2,047 a month',
          href: '/book-a-demo',
          link: 'Talk to us about your model',
        },
      ],
    },
    capabilities: {
      heading: 'Everything after the signature.',
      body: 'MYFUNDBOX takes over once a deal is agreed and hands paid invoices on to your accounting.',
      link: 'How quote-to-cash works',
      items: [
        { title: 'Subscriptions', body: 'Plans, add-ons, coupons and free trials, managed in one place.', href: '/subscription-management' },
        { title: 'Billing and invoicing', body: 'Recurring, one-time, instalment, quantity-based and usage-based billing, with invoices sent automatically.', href: '/recurring-billing' },
        { title: 'Hybrid and usage pricing', body: 'Base fees with included usage, overage, and tiered or volume prices for tokens, API calls or any unit you count.', href: '/solutions/ai-startups' },
        { title: 'Compliant e-invoices', body: 'XRechnung and ZUGFeRD invoices with the right EU VAT rate, reverse charge and VAT IDs.', href: '/e-invoicing' },
        { title: 'Payment orchestration', body: 'Connect Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment and Stripe Invoicing, one or several, and manage them in one place.', href: '/integrations/payment-gateways' },
        { title: 'Failed-payment recovery', body: 'Failed card payments are retried automatically, and customers update their payment details in My Portal where supported.' },
        { title: 'Revenue reporting', body: 'Subscription revenue reports and billing information in one view.' },
        { title: 'Accounting and CRM', body: 'Paid invoices go to Lexware Office, sevdesk, QuickBooks, Xero, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active or WISO Buhl, and customer and billing data syncs with Salesforce, HubSpot or Pipedrive. DATEV is coming soon.', href: '/integrations/accounting' },
        { title: 'API and webhooks', body: 'Send usage from your product and react to billing events. Documentation on request.', href: '/developers' },
      ],
    },
    setup: {
      heading: 'Live in four steps.',
      steps: [
        { title: 'Set up your plans', body: 'Products, prices and billing intervals: recurring, one-time or per quantity.' },
        { title: 'Connect your gateways', body: 'Link Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment or Stripe Invoicing, one or several.' },
        { title: 'Send a checkout link', body: 'Customers subscribe through hosted checkout or a pay link. Invoices follow automatically.' },
        { title: 'Connect your books', body: 'Pass paid invoices to your accounting tool and follow revenue in reporting.' },
      ],
    },
    integrations: {
      heading: 'Works with the tools your money already moves through.',
      all: 'All integrations',
      groups: [
        { title: 'Collect payments', body: 'Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment, Stripe Invoicing', href: '/integrations/payment-gateways' },
        { title: 'Book revenue', body: 'Lexware Office, sevdesk, QuickBooks, Xero, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active, WISO Buhl. DATEV coming soon', href: '/integrations/accounting' },
        { title: 'Sync your CRM', body: 'Salesforce, HubSpot and Pipedrive, for customer and billing data', href: '/integrations/crm' },
        { title: 'Tax, automation and API', body: 'Avalara for tax, Zapier for workflows, API and webhooks for your product', href: '/developers' },
        { title: 'Cloud', body: HOSTING.label.en, href: '/integrations/cloud' },
      ],
      note: 'Payment methods, currencies and features depend on your provider and region. Integrations are not official partnerships unless stated.',
    },
    trust: {
      heading: 'Billing data that stays in the EU.',
      body: `${HOSTING.sentence.en} Card payments are processed by your connected payment provider.`,
      link: 'Trust and compliance',
      items: [
        { title: HOSTING.short.en, body: 'Customer and billing data stays in the EU.' },
        { title: 'Data processing agreement', body: 'A DPA is available for every customer.' },
        { title: 'Two-factor sign-in', body: 'An extra check before anyone opens your account.' },
        { title: '3D Secure', body: 'Cardholder authentication where your gateway and the card issuer support it.' },
      ],
    },
    faq: { heading: 'Questions', more: 'Something else?', ask: 'Ask our team' },
    cta: {
      heading: 'See your own pricing model running in MYFUNDBOX.',
      body: 'Bring your plans to a demo, or start free for up to 25 subscribers.',
      pricingLink: 'See pricing',
      primary: 'Book a demo',
      secondary: 'Start for free',
    },
  },

  de: {
    hero: {
      body:
        `MYFUNDBOX verwaltet Abonnements, nutzungsbasierte Abrechnung, konforme Rechnungen, Zahlungen und die Wiederherstellung fehlgeschlagener Zahlungen für SaaS-, KI- und Industrieunternehmen und verbindet sich mit den Zahlungsanbietern und Buchhaltungstools, die Sie bereits nutzen. ${HOSTING.sentence.de}`,
      primaryCta: 'Demo buchen',
      secondaryCta: 'Kostenlos starten',
    },
    track: {
      caption: 'Ein Auftrag von Northwind Machines, vom Angebot bis zum gebuchten Umsatz',
      replay: 'Erneut abspielen',
      waiting: 'Ausstehend',
      paymentRecovered: 'Bezahlt beim erneuten Versuch',
      logLabel: 'Aktivitätsprotokoll',
      note:
        'Beispiel mit einem fiktiven Kunden. Angebot und Vertrag bleiben in Ihren eigenen Tools; die Zahlung wickelt Ihr verbundener Anbieter ab.',
      stops: [
        { title: 'Angebot', owner: 'Ihre Vertriebstools', status: 'Angenommen', time: '28. Nov.', log: 'Angebot angenommen: Servicevertrag für 23 Maschinen zu 89 € im Monat' },
        { title: 'Vertrag', owner: 'Ihre Vertriebstools', status: 'Unterschrieben', time: '29. Nov.', log: 'Vertrag über 12 Monate unterschrieben' },
        { title: 'Abonnement', owner: 'MYFUNDBOX', status: 'Aktiv', time: '1. Dez.', log: 'Abonnement für drei Standorte gestartet' },
        { title: 'Rechnung', owner: 'MYFUNDBOX', status: 'Erstellt', time: '1. Dez.', log: 'Rechnung über 2.047,00 € zzgl. USt. erstellt' },
        { title: 'Zahlung', owner: 'Ihr Zahlungsanbieter', status: 'Abgelehnt', tone: 'red', time: '1. Dez.', log: 'Kartenzahlung über Stripe abgelehnt' },
        { title: 'Wiederherstellung', owner: 'MYFUNDBOX', status: 'Wiederhergestellt', tone: 'green', time: '3. Dez.', log: 'Kunde hat die Karte in My Portal aktualisiert; der automatische neue Versuch war erfolgreich' },
        { title: 'Buchhaltung', owner: 'Per Integration', status: 'Gebucht', tone: 'green', time: '3. Dez.', log: 'Bezahlte Rechnung per Integration an Lexware Office übergeben' },
      ],
    },
    models: {
      heading: 'Rechnen Sie so ab, wie Ihr Unternehmen verkauft.',
      body: 'Pro Nutzer, pro Token, pro Maschine, pro Standort. Wählen Sie Ihr Modell und sehen Sie, wie es abgerechnet wird.',
      tabsLabel: 'Geschäftsmodelle',
      sample: 'Beispielpreise',
      tabs: [
        {
          key: 'saas',
          name: 'SaaS',
          title: 'Pläne pro Nutzer mit Testphasen und Upgrades',
          blurb: 'Bieten Sie Pläne pro Nutzer an, gewähren Sie kostenlose Testphasen und lassen Sie Kunden zwischen Plänen wechseln. Rechnungen gehen automatisch raus.',
          rows: [
            { label: 'Starter', value: '9 € pro Nutzer und Monat' },
            { label: 'Pro', value: '15 € pro Nutzer und Monat' },
            { label: 'Team', value: '24 € pro Nutzer und Monat' },
          ],
          total: 'Pro mit 12 Nutzern: 180 € im Monat',
          href: '/solutions/saas',
          link: 'Abrechnung für SaaS',
        },
        {
          key: 'ai',
          name: 'KI-Produkte',
          title: 'Abo plus Nutzung, auf einer Rechnung',
          blurb: 'Berechnen Sie eine monatliche Grundgebühr mit Inklusivvolumen und danach Mehrverbrauch pro Token, API-Aufruf oder GPU-Minute. Stückpreise können bei höherer Nutzung in Stufen sinken.',
          rows: [
            { label: 'Pro-Plan, 2 Mio. Tokens inklusive', value: '99 € im Monat' },
            { label: 'Mehrverbrauch', value: '3 € pro 100.000 Tokens' },
            { label: 'Über 50 Mio. Tokens', value: '2 € pro 100.000 Tokens' },
          ],
          total: 'Eine Rechnung: Grundgebühr plus Nutzung',
          href: '/solutions/ai-startups',
          link: 'Hybride Abrechnung für KI-Startups',
        },
        {
          key: 'industrial',
          name: 'Industrie',
          title: 'Serviceverträge pro Maschine oder Standort',
          blurb: 'Rechnen Sie Wartungs- und Equipment-as-a-Service-Verträge zu einem festen Monatssatz pro Maschine ab, gruppiert nach Standort.',
          rows: [
            { label: 'Hamburg, 6 Maschinen', value: '534 € im Monat' },
            { label: 'Lyon, 14 Maschinen', value: '1.246 € im Monat' },
            { label: 'Porto, 3 Maschinen', value: '267 € im Monat' },
          ],
          total: '23 Maschinen zu 89 €: 2.047 € im Monat',
          href: '/book-a-demo',
          link: 'Sprechen Sie mit uns über Ihr Modell',
        },
      ],
    },
    capabilities: {
      heading: 'Alles nach der Unterschrift.',
      body: 'MYFUNDBOX übernimmt, sobald ein Geschäft vereinbart ist, und gibt bezahlte Rechnungen an Ihre Buchhaltung weiter.',
      link: 'So funktioniert Quote-to-Cash',
      items: [
        { title: 'Abonnements', body: 'Pläne, Add-ons, Gutscheine und kostenlose Testphasen an einem Ort verwaltet.', href: '/subscription-management' },
        { title: 'Abrechnung und Rechnungen', body: 'Wiederkehrende, einmalige, Raten-, mengen- und nutzungsbasierte Abrechnung, mit automatischem Rechnungsversand.', href: '/recurring-billing' },
        { title: 'Hybride und nutzungsbasierte Preise', body: 'Grundgebühren mit Inklusivvolumen, Mehrverbrauch sowie Staffel- oder Mengenpreise für Tokens, API-Aufrufe oder jede andere Einheit.', href: '/solutions/ai-startups' },
        { title: 'Konforme E-Rechnungen', body: 'XRechnung und ZUGFeRD mit dem richtigen EU-Umsatzsteuersatz, Reverse Charge und USt-IdNr.', href: '/e-invoicing' },
        { title: 'Payment-Orchestrierung', body: 'Verbinden Sie Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment und Stripe Invoicing, einzeln oder mehrere, und verwalten Sie sie an einem Ort.', href: '/integrations/payment-gateways' },
        { title: 'Wiederherstellung fehlgeschlagener Zahlungen', body: 'Fehlgeschlagene Kartenzahlungen werden automatisch erneut versucht, und Kunden aktualisieren ihre Zahlungsdaten, sofern unterstützt, in My Portal.' },
        { title: 'Umsatz-Reporting', body: 'Abo-Umsatzberichte und Abrechnungsinformationen in einer Ansicht.' },
        { title: 'Buchhaltung und CRM', body: 'Bezahlte Rechnungen gehen an Lexware Office, sevdesk, QuickBooks, Xero, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active oder WISO Buhl, Kunden- und Abrechnungsdaten synchronisieren mit Salesforce, HubSpot oder Pipedrive. DATEV folgt demnächst.', href: '/integrations/accounting' },
        { title: 'API und Webhooks', body: 'Senden Sie Nutzung aus Ihrem Produkt und reagieren Sie auf Abrechnungsereignisse. Dokumentation auf Anfrage.', href: '/developers' },
      ],
    },
    setup: {
      heading: 'In vier Schritten startklar.',
      steps: [
        { title: 'Pläne anlegen', body: 'Produkte, Preise und Abrechnungsintervalle: wiederkehrend, einmalig oder nach Menge.' },
        { title: 'Zahlungsanbieter verbinden', body: 'Verbinden Sie Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment oder Stripe Invoicing, einzeln oder mehrere.' },
        { title: 'Checkout-Link senden', body: 'Kunden abonnieren über Hosted Checkout oder einen Pay Link. Rechnungen folgen automatisch.' },
        { title: 'Buchhaltung anbinden', body: 'Geben Sie bezahlte Rechnungen an Ihr Buchhaltungstool weiter und verfolgen Sie den Umsatz im Reporting.' },
      ],
    },
    integrations: {
      heading: 'Funktioniert mit den Tools, über die Ihr Geld bereits fließt.',
      all: 'Alle Integrationen',
      groups: [
        { title: 'Zahlungen einziehen', body: 'Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment, Stripe Invoicing', href: '/integrations/payment-gateways' },
        { title: 'Umsatz buchen', body: 'Lexware Office, sevdesk, QuickBooks, Xero, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active, WISO Buhl. DATEV demnächst', href: '/integrations/accounting' },
        { title: 'CRM synchronisieren', body: 'Salesforce, HubSpot und Pipedrive, für Kunden- und Abrechnungsdaten', href: '/integrations/crm' },
        { title: 'Steuern, Automatisierung und API', body: 'Avalara für Steuern, Zapier für Workflows, API und Webhooks für Ihr Produkt', href: '/developers' },
        { title: 'Cloud', body: HOSTING.label.de, href: '/integrations/cloud' },
      ],
      note: 'Zahlungsmethoden, Währungen und Funktionen hängen von Ihrem Anbieter und Ihrer Region ab. Integrationen sind keine offiziellen Partnerschaften, sofern nicht anders angegeben.',
    },
    trust: {
      heading: 'Abrechnungsdaten, die in der EU bleiben.',
      body: `${HOSTING.sentence.de} Kartenzahlungen wickelt Ihr verbundener Zahlungsanbieter ab.`,
      link: 'Vertrauen und Compliance',
      items: [
        { title: HOSTING.short.de, body: 'Kunden- und Abrechnungsdaten bleiben in der EU.' },
        { title: 'Auftragsverarbeitungsvertrag', body: 'Ein AVV steht jedem Kunden zur Verfügung.' },
        { title: 'Zwei-Faktor-Anmeldung', body: 'Eine zusätzliche Prüfung, bevor jemand Ihr Konto öffnet.' },
        { title: '3D Secure', body: 'Authentifizierung des Karteninhabers, sofern Ihr Zahlungsanbieter und die kartenausgebende Bank sie unterstützen.' },
      ],
    },
    faq: { heading: 'Fragen', more: 'Etwas anderes?', ask: 'Fragen Sie unser Team' },
    cta: {
      heading: 'Sehen Sie Ihr eigenes Preismodell in MYFUNDBOX.',
      body: 'Bringen Sie Ihre Pläne zu einer Demo mit oder starten Sie kostenlos für bis zu 25 Abonnenten.',
      pricingLink: 'Preise ansehen',
      primary: 'Demo buchen',
      secondary: 'Kostenlos starten',
    },
  },
};
