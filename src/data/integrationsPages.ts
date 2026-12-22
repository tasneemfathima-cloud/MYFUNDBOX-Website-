import type { PageMetadataEntry } from './pagesRegistry';
import { SITE_CONFIG } from './siteConfig';

/**
 * Integrations directory (/integrations) and the Avalara page (/integrations/avalara), EN + DE,
 * added 2026-12-22. These rebuild two of the old myfundbox.com URLs at the same paths
 * (both returned 404 on the live site on 2026-12-22). Directory data: integrationsDirectory.ts.
 *
 * Avalara: the only team-confirmed fact is "Avalara is available as an integration for tax
 * calculation" (featurePages.ts). Built-in EU VAT handling (rates, reverse charge, VAT IDs) is
 * confirmed separately. Statements about Avalara itself describe Avalara's public product.
 * The exact setup flow in MYFUNDBOX is not documented, so no settings screens are named.
 * German copy is a translation pending native-speaker sign-off.
 */

const AUTHOR = SITE_CONFIG.authors[0].id;
const UPDATED = '2026-12-22';

export const INTEGRATIONS_INDEX_PATH = '/integrations';
export const AVALARA_PATH = '/integrations/avalara';

const EN: PageMetadataEntry[] = [
  {
    path: INTEGRATIONS_INDEX_PATH,
    category: 'product',
    locale: 'en',
    title: 'Integrations: Payments, Accounting & CRM | MYFUNDBOX',
    description:
      'All MYFUNDBOX integrations by category: payment gateways, accounting software, CRM and sales, email marketing, tax, e-signature, messaging, automation and cloud.',
    h1: 'Integrations for every part of your revenue',
    aeoSummary:
      'MYFUNDBOX connects subscription billing to the tools you already use: payment gateways such as Stripe and GoCardless, accounting software such as Lexware Office and Xero, CRMs such as Salesforce and HubSpot, plus tax, email marketing, e-signature, messaging and automation tools. Browse them by category below.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Integrations', href: INTEGRATIONS_INDEX_PATH },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.85,
    sections: [],
    faqs: [
      {
        question: 'Which CRMs does MYFUNDBOX integrate with?',
        answer: 'Salesforce, HubSpot and Pipedrive. Customer and billing data stays in step between MYFUNDBOX and your CRM.',
      },
      {
        question: 'Which accounting software can I connect?',
        answer:
          'QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active and WISO Buhl. A DATEV integration is coming soon.',
      },
      {
        question: 'Do all integrations do the same thing?',
        answer: 'No. What each integration covers differs by tool and region. We can walk through the integrations you need in a demo.',
      },
      {
        question: 'My tool is not listed. Can I still connect it?',
        answer: 'You can build your own connection with the MYFUNDBOX REST API and webhooks, or automate it through Zapier. Ask us if you are unsure.',
      },
    ],
  },
  {
    path: AVALARA_PATH,
    category: 'product',
    locale: 'en',
    title: 'Avalara Tax Calculation Integration | MYFUNDBOX',
    description:
      'Use Avalara with MYFUNDBOX to calculate sales tax, VAT and GST on subscription invoices. When you need it, what you need and how it works with built-in EU VAT.',
    h1: 'Avalara tax calculation for subscription invoices',
    aeoSummary:
      'MYFUNDBOX integrates with Avalara for tax calculation. MYFUNDBOX runs your subscriptions and creates the invoices; Avalara works out the tax that applies to each one, using its own up-to-date rates and rules. It suits businesses selling into many tax jurisdictions, such as US states. EU VAT is also handled in MYFUNDBOX without Avalara.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Integrations', href: INTEGRATIONS_INDEX_PATH },
      { label: 'Avalara', href: AVALARA_PATH },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.7,
    sections: [
      {
        heading: 'What does the Avalara integration do?',
        directAnswer:
          'It lets Avalara calculate the tax on the invoices MYFUNDBOX creates. Avalara is a tax engine: it looks at where your customer is and what you sell, and applies the rate and rules for that place.',
        bullets: [
          'Tax calculation on subscription and one-time invoices created in MYFUNDBOX',
          'Rates and rules maintained by Avalara, so you do not track rate changes yourself',
          'Useful for sales tax in the US, where rates differ by state, county and city',
          'Billing, invoices and payment collection stay in MYFUNDBOX',
        ],
      },
      {
        heading: 'Do I need Avalara, or is built-in EU VAT enough?',
        directAnswer:
          'If you sell mainly in the EU, MYFUNDBOX already handles VAT: the right rate, reverse charge for business customers and VAT IDs on invoices. Avalara is worth adding when you sell into many tax jurisdictions outside that, or already use Avalara for the rest of your business.',
        table: {
          caption: 'Built-in EU VAT compared with the Avalara integration',
          headers: ['', 'Built-in EU VAT', 'With Avalara'],
          rows: [
            ['Best for', 'Selling in Germany and the EU', 'Selling into many countries, states or cities'],
            ['EU VAT rates and reverse charge', 'Yes', 'Calculated by Avalara'],
            ['US sales tax', 'No', 'Yes, by Avalara'],
            ['Extra account needed', 'No', 'Yes, an Avalara account'],
            ['E-invoices (XRechnung, ZUGFeRD)', 'Yes, in MYFUNDBOX', 'Yes, in MYFUNDBOX'],
          ],
        },
      },
      {
        heading: 'How do I get started?',
        directAnswer: 'You need your own Avalara account. The setup for your MYFUNDBOX account is agreed with our team.',
        numberedSteps: [
          { title: 'Have an Avalara account', detail: 'Sign up with Avalara, or use the account you already have. Avalara bills its service separately.' },
          { title: 'Connect it to MYFUNDBOX', detail: 'Ask our team to set up the Avalara connection for your MYFUNDBOX account.' },
          { title: 'Bill as usual', detail: 'Keep billing in MYFUNDBOX. The tax Avalara calculates appears on your invoices.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Avalara included in MYFUNDBOX pricing?',
        answer: 'No. You need your own Avalara account, which Avalara charges for separately.',
      },
      {
        question: 'Does Avalara file my tax returns?',
        answer:
          'The MYFUNDBOX integration is for tax calculation. Filing returns is a separate Avalara service; ask Avalara or your tax adviser about it.',
      },
      {
        question: 'Can I still send XRechnung and ZUGFeRD e-invoices?',
        answer: 'Yes. E-invoices are created by MYFUNDBOX, whether or not tax is calculated by Avalara.',
      },
    ],
  },
];

const DE: PageMetadataEntry[] = [
  {
    path: `/de${INTEGRATIONS_INDEX_PATH}`,
    category: 'product',
    locale: 'de',
    title: 'Integrationen: Zahlungen, Buchhaltung & CRM | MYFUNDBOX',
    description:
      'Alle MYFUNDBOX-Integrationen nach Kategorie: Zahlungsanbieter, Buchhaltungssoftware, CRM und Vertrieb, E-Mail-Marketing, Steuern, E-Signatur, Messaging, Automatisierung und Cloud.',
    h1: 'Integrationen für jeden Teil Ihres Umsatzes',
    aeoSummary:
      'MYFUNDBOX verbindet die Abo-Abrechnung mit Ihren bestehenden Tools: Zahlungsanbieter wie Stripe und GoCardless, Buchhaltung wie Lexware Office und Xero, CRMs wie Salesforce und HubSpot sowie Tools für Steuern, E-Mail-Marketing, E-Signatur, Messaging und Automatisierung. Unten finden Sie alle nach Kategorie.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'Integrationen', href: `/de${INTEGRATIONS_INDEX_PATH}` },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.85,
    sections: [],
    faqs: [
      {
        question: 'Mit welchen CRMs ist MYFUNDBOX verbunden?',
        answer: 'Salesforce, HubSpot und Pipedrive. Kunden- und Abrechnungsdaten bleiben zwischen MYFUNDBOX und Ihrem CRM im Einklang.',
      },
      {
        question: 'Welche Buchhaltungssoftware kann ich anbinden?',
        answer:
          'QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active und WISO Buhl. Eine DATEV-Integration folgt demnächst.',
      },
      {
        question: 'Können alle Integrationen dasselbe?',
        answer: 'Nein. Der Umfang unterscheidet sich je nach Tool und Region. In einer Demo gehen wir die Integrationen durch, die Sie brauchen.',
      },
      {
        question: 'Mein Tool ist nicht aufgeführt. Kann ich es trotzdem anbinden?',
        answer: 'Sie können eine eigene Anbindung über die REST-API und Webhooks von MYFUNDBOX bauen oder über Zapier automatisieren. Fragen Sie uns im Zweifel.',
      },
    ],
  },
  {
    path: `/de${AVALARA_PATH}`,
    category: 'product',
    locale: 'de',
    title: 'Avalara-Integration zur Steuerberechnung | MYFUNDBOX',
    description:
      'Mit Avalara berechnet MYFUNDBOX Sales Tax, Umsatzsteuer und GST auf Abo-Rechnungen. Wann Sie es brauchen und wie es mit der integrierten EU-Umsatzsteuer zusammenspielt.',
    h1: 'Avalara-Steuerberechnung für Abo-Rechnungen',
    aeoSummary:
      'MYFUNDBOX ist für die Steuerberechnung mit Avalara verbunden. MYFUNDBOX steuert Ihre Abonnements und erstellt die Rechnungen; Avalara ermittelt die jeweils geltende Steuer mit eigenen, aktuellen Sätzen und Regeln. Das passt zu Unternehmen, die in viele Steuergebiete verkaufen, etwa US-Bundesstaaten. Die EU-Umsatzsteuer übernimmt MYFUNDBOX auch ohne Avalara.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'Integrationen', href: `/de${INTEGRATIONS_INDEX_PATH}` },
      { label: 'Avalara', href: `/de${AVALARA_PATH}` },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.7,
    sections: [
      {
        heading: 'Was leistet die Avalara-Integration?',
        directAnswer:
          'Avalara berechnet die Steuer auf den Rechnungen, die MYFUNDBOX erstellt. Avalara ist eine Steuer-Engine: Sie berücksichtigt, wo Ihr Kunde sitzt und was Sie verkaufen, und wendet den dort geltenden Satz und die Regeln an.',
        bullets: [
          'Steuerberechnung auf wiederkehrenden und einmaligen Rechnungen aus MYFUNDBOX',
          'Sätze und Regeln pflegt Avalara, Sie verfolgen Satzänderungen nicht selbst',
          'Hilfreich für US-Sales-Tax, deren Sätze je nach Bundesstaat, County und Stadt variieren',
          'Abrechnung, Rechnungen und Zahlungseinzug bleiben in MYFUNDBOX',
        ],
      },
      {
        heading: 'Brauche ich Avalara, oder reicht die integrierte EU-Umsatzsteuer?',
        directAnswer:
          'Wenn Sie hauptsächlich in der EU verkaufen, übernimmt MYFUNDBOX die Umsatzsteuer bereits: den richtigen Satz, Reverse Charge für Geschäftskunden und USt-IdNrn. auf Rechnungen. Avalara lohnt sich, wenn Sie darüber hinaus in viele Steuergebiete verkaufen oder Avalara schon im Unternehmen nutzen.',
        table: {
          caption: 'Integrierte EU-Umsatzsteuer im Vergleich zur Avalara-Integration',
          headers: ['', 'Integrierte EU-Umsatzsteuer', 'Mit Avalara'],
          rows: [
            ['Geeignet für', 'Verkauf in Deutschland und der EU', 'Verkauf in viele Länder, Bundesstaaten oder Städte'],
            ['EU-Steuersätze und Reverse Charge', 'Ja', 'Von Avalara berechnet'],
            ['US-Sales-Tax', 'Nein', 'Ja, durch Avalara'],
            ['Zusätzliches Konto nötig', 'Nein', 'Ja, ein Avalara-Konto'],
            ['E-Rechnungen (XRechnung, ZUGFeRD)', 'Ja, in MYFUNDBOX', 'Ja, in MYFUNDBOX'],
          ],
        },
      },
      {
        heading: 'Wie starte ich?',
        directAnswer: 'Sie brauchen ein eigenes Avalara-Konto. Die Einrichtung für Ihr MYFUNDBOX-Konto stimmen Sie mit unserem Team ab.',
        numberedSteps: [
          { title: 'Avalara-Konto bereithalten', detail: 'Registrieren Sie sich bei Avalara oder nutzen Sie Ihr bestehendes Konto. Avalara rechnet seinen Service separat ab.' },
          { title: 'Mit MYFUNDBOX verbinden', detail: 'Bitten Sie unser Team, die Avalara-Verbindung für Ihr MYFUNDBOX-Konto einzurichten.' },
          { title: 'Wie gewohnt abrechnen', detail: 'Die Abrechnung bleibt in MYFUNDBOX. Die von Avalara berechnete Steuer erscheint auf Ihren Rechnungen.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Ist Avalara im MYFUNDBOX-Preis enthalten?',
        answer: 'Nein. Sie brauchen ein eigenes Avalara-Konto, das Avalara separat berechnet.',
      },
      {
        question: 'Reicht Avalara meine Steuererklärungen ein?',
        answer:
          'Die MYFUNDBOX-Integration dient der Steuerberechnung. Die Abgabe von Erklärungen ist ein eigener Avalara-Service; fragen Sie dazu Avalara oder Ihren Steuerberater.',
      },
      {
        question: 'Kann ich weiterhin XRechnung- und ZUGFeRD-Rechnungen senden?',
        answer: 'Ja. E-Rechnungen erstellt MYFUNDBOX, unabhängig davon, ob Avalara die Steuer berechnet.',
      },
    ],
  },
];

export const INTEGRATIONS_PAGES: PageMetadataEntry[] = [...EN, ...DE];
