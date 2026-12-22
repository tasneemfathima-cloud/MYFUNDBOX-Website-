import type { PageMetadataEntry } from './pagesRegistry';
import { SITE_CONFIG } from './siteConfig';
import { HOSTING } from './hosting';

/**
 * Feature pages added 2026-12-03, EN + DE: hybrid billing for AI companies, API & webhooks,
 * e-invoicing (XRechnung, ZUGFeRD, EU VAT) and the Salesforce CRM integration.
 *
 * Facts confirmed by the MYFUNDBOX team on 2026-12-03 (docs/PHASE-3A-outstanding-evidence.md §9):
 *   - usage metering, base fee + included usage + overage, tiered and volume pricing
 *     (prepaid credits are NOT supported and are not mentioned),
 *   - API and webhooks are available; documentation is shared on request (no public reference,
 *     so no endpoints are named and docs.myfundbox.com is not linked),
 *   - XRechnung, ZUGFeRD / Factur-X and EU VAT handling (rates, reverse charge, VAT IDs on invoices),
 *   - Salesforce is live; DATEV is coming soon.
 * Salesforce scope and setup steps follow MYFUNDBOX's own live page myfundbox.com/integrations/salesforce.
 * Prices on these pages are sample figures and are labelled as such.
 * German copy is a translation pending native-speaker sign-off.
 */

const AUTHOR = SITE_CONFIG.authors[0].id;
const UPDATED = '2026-12-03';

export const FEATURE_PATHS = {
  aiBilling: '/solutions/ai-startups',
  api: '/developers',
  eInvoicing: '/e-invoicing',
  crm: '/integrations/crm',
} as const;

const EN: PageMetadataEntry[] = [
  /* ---------------------------------------------------------------------------------------- */
  /* Hybrid billing for AI startups                                                            */
  /* ---------------------------------------------------------------------------------------- */
  {
    path: FEATURE_PATHS.aiBilling,
    category: 'solution',
    locale: 'en',
    title: 'Hybrid Billing for AI Startups | MYFUNDBOX',
    description:
      'Bill AI products on subscriptions plus usage: tokens, API calls or GPU minutes, with base fees, included usage, overage and tiered pricing, on one invoice.',
    h1: 'Hybrid billing for AI startups: subscriptions plus usage',
    aeoSummary:
      'MYFUNDBOX bills AI products on a mix of subscription fees and usage. You send usage such as tokens, API calls or GPU minutes to MYFUNDBOX, it rates that usage against the customer’s plan, adds it to the subscription and sends one invoice, collected through the payment provider you already use.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Solutions', href: FEATURE_PATHS.aiBilling },
      { label: 'AI startups', href: FEATURE_PATHS.aiBilling },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.9,
    sections: [
      {
        heading: 'Which pricing models can an AI company run in MYFUNDBOX?',
        directAnswer:
          'Most AI products start with one price model and end up combining several. MYFUNDBOX supports each model below on its own or together on the same subscription.',
        table: {
          caption: 'AI pricing models in MYFUNDBOX (prices are sample figures)',
          headers: ['Pricing model', 'How it bills', 'Example'],
          rows: [
            ['Flat subscription', 'A fixed monthly or annual fee', 'Pro plan at €49 a month'],
            ['Per seat', 'A price per user; seats can be added or removed', '€20 per seat a month'],
            ['Pay as you go', 'Only the usage of the billing period', '€0.40 per 1,000 API calls'],
            ['Base fee with included usage and overage', 'The fee covers an allowance; usage above it is charged per unit', '€99 a month including 2 million tokens, then €3 per 100,000 tokens'],
            ['Tiered (graduated) pricing', 'Each usage band has its own unit price', 'First 10,000 images at €0.05, the next 40,000 at €0.04'],
            ['Volume pricing', 'All usage is priced at the rate of the tier reached', 'Over 50,000 images in a month: every image at €0.03'],
            ['Seats plus usage', 'A per-seat plan with usage charged on top', '5 seats at €20, plus GPU minutes at €0.08 each'],
            ['Add-ons', 'Extra features or capacity on any plan', 'Priority processing at €20 a month'],
          ],
        },
      },
      {
        heading: 'How does usage reach the invoice?',
        directAnswer:
          'Your product sends usage to MYFUNDBOX, MYFUNDBOX rates it against the customer’s plan, and the usage charges are invoiced together with the subscription fee.',
        numberedSteps: [
          {
            title: 'Send usage',
            detail:
              'Your product reports usage per customer through the MYFUNDBOX API, in the units you price on: tokens, API calls, requests, images, minutes or seats.',
          },
          {
            title: 'MYFUNDBOX rates it',
            detail:
              'Usage is counted for the billing period and priced by the plan: included allowance first, then overage, tier or volume prices.',
          },
          {
            title: 'Invoice and collect',
            detail:
              'One invoice shows the subscription fee and the usage. It is collected through your connected gateway, and failed card payments are retried automatically.',
          },
        ],
      },
      {
        heading: 'AI use cases MYFUNDBOX bills today',
        directAnswer:
          'Whatever your AI product does, the bill comes down to a fee, a quantity or both. These are the most common set-ups.',
        bullets: [
          'LLM and API products: charge per token or per API call, with a monthly plan that includes a set amount and overage above it.',
          'AI copilots and assistants: sell per seat, with usage limits per plan and overage when a team uses more.',
          'Image, video and voice generation: charge per image, per rendered minute or per generation, with lower unit prices at higher volumes.',
          'Inference and GPU platforms: bill GPU minutes or compute hours as pay-as-you-go or on top of a reserved base fee.',
          'AI agents: price per task, conversation or resolved ticket, alone or combined with a platform fee.',
          'Data and model APIs: charge per request with graduated tiers, so heavy users pay less per unit.',
          'Enterprise contracts: a committed base fee for the contract, with usage above the included amount billed as overage.',
        ],
      },
      {
        heading: 'What else an AI startup gets with MYFUNDBOX',
        directAnswer:
          'Hybrid pricing is only one part of billing. The rest of the cycle, from checkout to accounting, runs in the same place.',
        bullets: [
          'Your own payment providers: Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment and Stripe Invoicing, one or several at once.',
          'Free trials, coupons and add-ons on any plan, and customers move between monthly and annual billing.',
          'E-invoices in XRechnung and ZUGFeRD for business customers in Germany, with EU VAT, reverse charge and VAT IDs on every invoice.',
          'Salesforce integration, so sales and finance work from the same customer and billing data.',
          'API and webhooks to connect billing to your product.',
          `${HOSTING.sentence.en} No revenue share on any plan. Start free for up to 25 subscribers.`,
        ],
      },
    ],
    faqs: [
      {
        question: 'Can one invoice include both the subscription fee and the usage?',
        answer:
          'Yes. The plan fee and the usage charges for the billing period appear on the same invoice, so customers get one bill and you collect one payment.',
      },
      {
        question: 'Which units can we bill on?',
        answer:
          'The units you define for your product, for example tokens, API calls, requests, images, GPU minutes or seats. Each unit gets its own price on the plan.',
      },
      {
        question: 'How does usage get into MYFUNDBOX?',
        answer:
          'Your product sends it through the MYFUNDBOX API. The API documentation is shared on request; ask for it in a demo or through our contact page.',
      },
      {
        question: 'Can the unit price drop at higher volumes?',
        answer:
          'Yes. Tiered pricing gives each usage band its own price, and volume pricing applies the rate of the tier reached to all usage in the period.',
      },
      {
        question: 'Do we have to change payment provider?',
        answer:
          'No. Payments are processed by the provider you connect, such as Stripe, GoCardless, Mollie, PayPal or Checkout.com. MYFUNDBOX manages the billing around them.',
      },
      {
        question: 'Does MYFUNDBOX take a share of our revenue?',
        answer: 'No. There is no revenue share on any plan, and you can start for free with up to 25 subscribers.',
      },
    ],
  },

  /* ---------------------------------------------------------------------------------------- */
  /* API & webhooks                                                                            */
  /* ---------------------------------------------------------------------------------------- */
  {
    path: FEATURE_PATHS.api,
    category: 'product',
    locale: 'en',
    title: 'API & Webhooks for Subscription Billing | MYFUNDBOX',
    description:
      'Connect your product to MYFUNDBOX billing with the API and webhooks: send usage for usage-based pricing and react to billing events. Documentation on request.',
    h1: 'API and webhooks',
    aeoSummary:
      'MYFUNDBOX has an API and webhooks for teams that want to connect billing to their own product. Use the API to send usage for usage-based and hybrid pricing, and use webhooks so your systems hear about billing events as they happen. The API documentation is shared on request.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'API and webhooks', href: FEATURE_PATHS.api },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.8,
    sections: [
      {
        heading: 'What can you do with the MYFUNDBOX API?',
        directAnswer:
          'The API connects MYFUNDBOX to the product you built. The most common reason is usage-based billing: your product reports what each customer used, and MYFUNDBOX rates and invoices it.',
        bullets: [
          'Send usage per customer for usage-based, overage, tiered and volume pricing.',
          'Keep billing in step with your product, so what a customer can use matches what they pay for.',
          'Receive webhooks when billing events happen, so your product, CRM or data warehouse can react without polling.',
          'Combine with no-code tools: Zapier for workflows and the Salesforce integration for CRM data.',
        ],
      },
      {
        heading: 'How do you get access?',
        directAnswer:
          'The API documentation is not published on a public site yet. We share it with your team on request, together with help for your first connection.',
        numberedSteps: [
          { title: 'Ask for the documentation', detail: 'Book a demo or contact us and tell us what you want to connect.' },
          { title: 'Plan the connection', detail: 'We walk your developers through the API and webhooks for your use case, such as usage reporting.' },
          { title: 'Go live', detail: 'Your product sends usage and listens for billing events, and MYFUNDBOX handles invoices and payments.' },
        ],
      },
      {
        heading: 'Do you need the API to get started?',
        directAnswer:
          'No. Plans, prices, checkout links, payment gateways and accounting integrations are set up in the MYFUNDBOX app without code. The API is for teams that bill on usage or want billing events inside their own systems.',
      },
    ],
    faqs: [
      {
        question: 'Is there a public API reference?',
        answer: 'Not yet. The API documentation is shared on request. Ask for it in a demo or through our contact page.',
      },
      {
        question: 'Does MYFUNDBOX support webhooks?',
        answer: 'Yes. Webhooks notify your systems about billing events, so you do not have to poll MYFUNDBOX for changes.',
      },
      {
        question: 'Can we send usage from our product?',
        answer:
          'Yes. Usage is sent through the API per customer and rated against the customer’s plan: included usage, overage, tiered or volume prices.',
      },
      {
        question: 'Can non-developers connect other tools?',
        answer: 'Yes. Zapier covers workflow automation, and Salesforce, the payment gateways and the accounting tools connect from the app.',
      },
    ],
  },

  /* ---------------------------------------------------------------------------------------- */
  /* E-invoicing                                                                               */
  /* ---------------------------------------------------------------------------------------- */
  {
    path: FEATURE_PATHS.eInvoicing,
    category: 'product',
    locale: 'en',
    title: 'E-Invoicing with XRechnung & ZUGFeRD | MYFUNDBOX',
    description:
      'MYFUNDBOX issues e-invoices in XRechnung and ZUGFeRD (Factur-X) and handles EU VAT: the right rate, reverse charge and VAT IDs on every invoice.',
    h1: 'Compliant e-invoices: XRechnung, ZUGFeRD and EU VAT',
    aeoSummary:
      'MYFUNDBOX issues invoices in the German e-invoice formats XRechnung and ZUGFeRD (Factur-X), and it handles EU VAT on every invoice: the correct VAT rate, reverse charge for business customers in other EU countries, and VAT IDs shown on the invoice. Invoices are created automatically for each subscription and usage charge.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'E-invoicing', href: FEATURE_PATHS.eInvoicing },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.85,
    sections: [
      {
        heading: 'Which invoice formats does MYFUNDBOX produce?',
        directAnswer:
          'Alongside the PDF invoice, MYFUNDBOX produces the two e-invoice formats used in Germany, so business and public-sector customers receive invoices their software can read.',
        table: {
          caption: 'Invoice formats in MYFUNDBOX',
          headers: ['Format', 'What it is', 'Who usually asks for it'],
          rows: [
            ['XRechnung', 'The German e-invoice standard: structured invoice data that accounting software reads directly', 'Public-sector buyers in Germany and a growing number of business customers'],
            ['ZUGFeRD / Factur-X', 'A PDF that people can read, with the structured invoice data embedded in the same file', 'Business customers who want a readable invoice and automatic processing'],
            ['PDF invoice', 'A classic invoice for people to read', 'Consumers and customers outside e-invoicing rules'],
          ],
        },
      },
      {
        heading: 'Why e-invoicing matters for businesses in Germany',
        directAnswer:
          'Germany is moving business-to-business invoicing to e-invoices in stages. Since 1 January 2025, every business in Germany must be able to receive e-invoices. From 2027, businesses with more than €800,000 turnover in the previous year must issue them, and from 2028 every business must. A plain PDF no longer counts as an e-invoice. Check the rules for your company with your tax adviser.',
        bullets: [
          'Customers that already process XRechnung or ZUGFeRD can book your invoices without re-typing them.',
          'Public-sector buyers in Germany expect XRechnung.',
          'Billing from MYFUNDBOX now means you are ready when the obligation to issue e-invoices applies to you.',
        ],
      },
      {
        heading: 'How does MYFUNDBOX handle EU VAT?',
        directAnswer:
          'Every invoice carries the VAT treatment that fits the customer, so subscription and usage invoices are correct across the EU.',
        bullets: [
          'The correct VAT rate for the customer.',
          'Reverse charge for business customers in other EU countries, with the required wording on the invoice.',
          'Your VAT ID and your customer’s VAT ID shown on the invoice.',
          'Avalara is available as an integration for tax calculation.',
        ],
      },
      {
        heading: 'From subscription to e-invoice',
        directAnswer: 'Invoices are created by billing itself, so there is no separate invoicing step to remember.',
        numberedSteps: [
          { title: 'Bill', detail: 'A subscription renews or usage is rated, and MYFUNDBOX creates the invoice automatically.' },
          { title: 'Apply VAT', detail: 'The right rate or reverse charge is applied, with VAT IDs on the invoice.' },
          { title: 'Deliver and collect', detail: 'The invoice goes out as PDF, XRechnung or ZUGFeRD, and payment is collected through your gateway.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Does MYFUNDBOX create XRechnung invoices?',
        answer: 'Yes. MYFUNDBOX produces invoices in the XRechnung format, the German e-invoice standard.',
      },
      {
        question: 'Does MYFUNDBOX support ZUGFeRD and Factur-X?',
        answer: 'Yes. ZUGFeRD invoices, also known as Factur-X, combine a readable PDF with structured invoice data in one file.',
      },
      {
        question: 'How is reverse charge handled?',
        answer:
          'For business customers in another EU country, the invoice is issued without VAT under the reverse-charge rule, with the reverse-charge note and both VAT IDs on the invoice.',
      },
      {
        question: 'Do usage-based charges get e-invoices too?',
        answer: 'Yes. Usage, overage and subscription fees are invoiced together, in the same formats and with the same VAT handling.',
      },
      {
        question: 'Is a PDF invoice an e-invoice?',
        answer:
          'No. Under German rules an e-invoice must contain structured data, as XRechnung and ZUGFeRD do. A plain PDF is treated as an “other invoice”.',
      },
    ],
  },

  /* ---------------------------------------------------------------------------------------- */
  /* CRM: Salesforce                                                                           */
  /* ---------------------------------------------------------------------------------------- */
  {
    path: FEATURE_PATHS.crm,
    category: 'product',
    locale: 'en',
    title: 'Salesforce CRM Integration | MYFUNDBOX',
    description:
      'Connect MYFUNDBOX with Salesforce to sync customer and billing data, so sales and finance work from the same records from closed deal to paid invoice.',
    h1: 'Salesforce integration',
    aeoSummary:
      'MYFUNDBOX connects with Salesforce to sync customer and billing data, so your CRM shows what each customer is subscribed to and billed for. Deals close in Salesforce; subscriptions, invoices and payments run in MYFUNDBOX, and your sales and finance teams work from the same records.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Integrations', href: '/integrations/payment-gateways' },
      { label: 'CRM and Salesforce', href: FEATURE_PATHS.crm },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.8,
    sections: [
      {
        heading: 'What does the Salesforce integration do?',
        directAnswer:
          'It syncs customer and billing data between Salesforce and MYFUNDBOX, so nobody has to copy accounts or billing details from one system to the other.',
        bullets: [
          'Accounts and opportunities in Salesforce map to customers and billing in MYFUNDBOX.',
          'Billing triggers turn a closed opportunity into recurring billing without manual hand-over.',
          'Sales sees subscriptions, invoices and payments in the CRM, finance sees the deal behind each subscription.',
          'Fits the quote-to-cash flow: quote and contract in your sales tools, everything after the signature in MYFUNDBOX.',
        ],
      },
      {
        heading: 'How do you connect Salesforce?',
        directAnswer: 'The connection is set up in the MYFUNDBOX app, without code.',
        numberedSteps: [
          { title: 'Open integrations', detail: 'In MYFUNDBOX, go to Integrations, then CRM and sales tools, and select Salesforce.' },
          { title: 'Authorise Salesforce', detail: 'Click Connect and sign in to authorise your Salesforce account.' },
          { title: 'Map your data', detail: 'Map opportunities, accounts and billing triggers to automate the hand-over to billing.' },
        ],
      },
      {
        heading: 'Which other tools does MYFUNDBOX connect to?',
        directAnswer:
          'Salesforce sits alongside the payment, accounting, tax and automation integrations, so the whole revenue flow connects.',
        table: {
          caption: 'MYFUNDBOX integrations by category',
          headers: ['Category', 'Integrations', 'Status'],
          rows: [
            ['CRM', 'Salesforce, HubSpot, Pipedrive', 'Live'],
            ['Payments', 'Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment, Stripe Invoicing', 'Live'],
            ['Accounting', 'QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active, WISO Buhl', 'Live'],
            ['Accounting', 'DATEV', 'Coming soon'],
            ['Tax', 'Avalara', 'Live'],
            ['Automation', 'Zapier', 'Live'],
            ['Your own systems', 'API and webhooks (documentation on request)', 'Live'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Is the Salesforce integration available now?',
        answer: 'Yes. Salesforce is a live integration you can connect from the MYFUNDBOX app.',
      },
      {
        question: 'Which data is synced?',
        answer:
          'Customer and billing data. You map Salesforce accounts, opportunities and billing triggers during setup; we can walk through the mapping for your org in a demo.',
      },
      {
        question: 'Is DATEV available?',
        answer: 'DATEV is coming soon. Today, paid invoices go to QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active or WISO Buhl through an integration.',
      },
      {
        question: 'Do integrations mean official partnerships?',
        answer: 'No. Integrations are not official partnerships unless stated.',
      },
    ],
  },
];

const DE: PageMetadataEntry[] = [
  {
    ...EN[0],
    path: `/de${FEATURE_PATHS.aiBilling}`,
    locale: 'de',
    title: 'Hybride Abrechnung für KI-Startups | MYFUNDBOX',
    description:
      'KI-Produkte mit Abo plus Nutzung abrechnen: Tokens, API-Aufrufe oder GPU-Minuten, mit Grundgebühr, Inklusivvolumen, Mehrverbrauch und Staffelpreisen auf einer Rechnung.',
    h1: 'Hybride Abrechnung für KI-Startups: Abo plus Nutzung',
    aeoSummary:
      'MYFUNDBOX rechnet KI-Produkte als Kombination aus Abo-Gebühr und Nutzung ab. Sie senden Nutzung wie Tokens, API-Aufrufe oder GPU-Minuten an MYFUNDBOX, MYFUNDBOX bewertet sie nach dem Plan des Kunden, fügt sie dem Abonnement hinzu und stellt eine Rechnung, eingezogen über Ihren bestehenden Zahlungsanbieter.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'Lösungen', href: `/de${FEATURE_PATHS.aiBilling}` },
      { label: 'KI-Startups', href: `/de${FEATURE_PATHS.aiBilling}` },
    ],
    sections: [
      {
        heading: 'Welche Preismodelle kann ein KI-Unternehmen in MYFUNDBOX abbilden?',
        directAnswer:
          'Die meisten KI-Produkte starten mit einem Preismodell und kombinieren später mehrere. MYFUNDBOX unterstützt jedes Modell einzeln oder zusammen im selben Abonnement.',
        table: {
          caption: 'KI-Preismodelle in MYFUNDBOX (Beispielpreise)',
          headers: ['Preismodell', 'So wird abgerechnet', 'Beispiel'],
          rows: [
            ['Festes Abo', 'Eine feste Monats- oder Jahresgebühr', 'Pro-Plan für 49 € im Monat'],
            ['Pro Nutzer', 'Ein Preis pro Nutzer; Plätze lassen sich hinzufügen oder entfernen', '20 € pro Nutzer und Monat'],
            ['Pay as you go', 'Nur die Nutzung des Abrechnungszeitraums', '0,40 € pro 1.000 API-Aufrufe'],
            ['Grundgebühr mit Inklusivvolumen und Mehrverbrauch', 'Die Gebühr deckt ein Kontingent ab; Nutzung darüber wird pro Einheit berechnet', '99 € im Monat inklusive 2 Millionen Tokens, danach 3 € pro 100.000 Tokens'],
            ['Staffelpreise', 'Jede Nutzungsstufe hat ihren eigenen Stückpreis', 'Erste 10.000 Bilder zu 0,05 €, die nächsten 40.000 zu 0,04 €'],
            ['Mengenpreise', 'Die gesamte Nutzung wird zum Preis der erreichten Stufe berechnet', 'Über 50.000 Bilder im Monat: jedes Bild zu 0,03 €'],
            ['Nutzer plus Nutzung', 'Ein Plan pro Nutzer, Nutzung wird zusätzlich berechnet', '5 Nutzer zu je 20 €, dazu GPU-Minuten zu je 0,08 €'],
            ['Add-ons', 'Zusätzliche Funktionen oder Kapazität zu jedem Plan', 'Priorisierte Verarbeitung für 20 € im Monat'],
          ],
        },
      },
      {
        heading: 'Wie kommt die Nutzung auf die Rechnung?',
        directAnswer:
          'Ihr Produkt sendet die Nutzung an MYFUNDBOX, MYFUNDBOX bewertet sie nach dem Plan des Kunden, und die Nutzungsgebühren werden zusammen mit der Abo-Gebühr abgerechnet.',
        numberedSteps: [
          { title: 'Nutzung senden', detail: 'Ihr Produkt meldet die Nutzung pro Kunde über die MYFUNDBOX-API, in Ihren Preiseinheiten: Tokens, API-Aufrufe, Anfragen, Bilder, Minuten oder Nutzer.' },
          { title: 'MYFUNDBOX bewertet', detail: 'Die Nutzung wird für den Abrechnungszeitraum gezählt und nach dem Plan bepreist: erst das Inklusivvolumen, dann Mehrverbrauch, Staffel- oder Mengenpreise.' },
          { title: 'Abrechnen und einziehen', detail: 'Eine Rechnung zeigt Abo-Gebühr und Nutzung. Sie wird über Ihren Zahlungsanbieter eingezogen, fehlgeschlagene Kartenzahlungen werden automatisch wiederholt.' },
        ],
      },
      {
        heading: 'KI-Anwendungsfälle, die MYFUNDBOX heute abrechnet',
        directAnswer:
          'Was Ihr KI-Produkt auch tut: Die Rechnung besteht aus einer Gebühr, einer Menge oder beidem. Das sind die häufigsten Modelle.',
        bullets: [
          'LLM- und API-Produkte: Abrechnung pro Token oder API-Aufruf, mit einem Monatsplan inklusive Kontingent und Mehrverbrauch darüber.',
          'KI-Copiloten und Assistenten: Verkauf pro Nutzer, mit Nutzungsgrenzen je Plan und Mehrverbrauch, wenn ein Team mehr nutzt.',
          'Bild-, Video- und Sprachgenerierung: Abrechnung pro Bild, pro gerenderter Minute oder pro Generierung, mit niedrigeren Stückpreisen bei höheren Mengen.',
          'Inferenz- und GPU-Plattformen: GPU-Minuten oder Rechenstunden als Pay as you go oder zusätzlich zu einer reservierten Grundgebühr.',
          'KI-Agenten: Preis pro Aufgabe, Gespräch oder gelöstem Ticket, allein oder kombiniert mit einer Plattformgebühr.',
          'Daten- und Modell-APIs: Abrechnung pro Anfrage mit Staffelpreisen, sodass Vielnutzer weniger pro Einheit zahlen.',
          'Enterprise-Verträge: eine feste Grundgebühr, Nutzung über dem Inklusivvolumen wird als Mehrverbrauch abgerechnet.',
        ],
      },
      {
        heading: 'Was ein KI-Startup mit MYFUNDBOX außerdem bekommt',
        directAnswer:
          'Hybride Preise sind nur ein Teil der Abrechnung. Der Rest, vom Checkout bis zur Buchhaltung, läuft am selben Ort.',
        bullets: [
          'Ihre eigenen Zahlungsanbieter: Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment und Stripe Invoicing, einzeln oder mehrere zugleich.',
          'Kostenlose Testphasen, Gutscheine und Add-ons zu jedem Plan; Kunden wechseln zwischen monatlicher und jährlicher Abrechnung.',
          'E-Rechnungen als XRechnung und ZUGFeRD für Geschäftskunden in Deutschland, mit EU-Umsatzsteuer, Reverse Charge und USt-IdNr. auf jeder Rechnung.',
          'Salesforce-Integration, damit Vertrieb und Finanzen mit denselben Kunden- und Abrechnungsdaten arbeiten.',
          'API und Webhooks, um die Abrechnung mit Ihrem Produkt zu verbinden.',
          `${HOSTING.sentence.de} Keine Umsatzbeteiligung in allen Tarifen. Kostenlos starten für bis zu 25 Abonnenten.`,
        ],
      },
    ],
    faqs: [
      { question: 'Kann eine Rechnung Abo-Gebühr und Nutzung zugleich enthalten?', answer: 'Ja. Plangebühr und Nutzungsgebühren des Abrechnungszeitraums stehen auf derselben Rechnung, Ihre Kunden erhalten also eine Rechnung und Sie ziehen eine Zahlung ein.' },
      { question: 'Nach welchen Einheiten können wir abrechnen?', answer: 'Nach den Einheiten, die Sie für Ihr Produkt festlegen, zum Beispiel Tokens, API-Aufrufe, Anfragen, Bilder, GPU-Minuten oder Nutzer. Jede Einheit erhält ihren eigenen Preis im Plan.' },
      { question: 'Wie kommt die Nutzung in MYFUNDBOX?', answer: 'Ihr Produkt sendet sie über die MYFUNDBOX-API. Die API-Dokumentation erhalten Sie auf Anfrage, in einer Demo oder über unsere Kontaktseite.' },
      { question: 'Kann der Stückpreis bei höherer Nutzung sinken?', answer: 'Ja. Bei Staffelpreisen hat jede Nutzungsstufe ihren eigenen Preis, bei Mengenpreisen gilt der Preis der erreichten Stufe für die gesamte Nutzung des Zeitraums.' },
      { question: 'Müssen wir den Zahlungsanbieter wechseln?', answer: 'Nein. Zahlungen wickelt der Anbieter ab, den Sie verbinden, etwa Stripe, GoCardless, Mollie, PayPal oder Checkout.com. MYFUNDBOX steuert die Abrechnung drumherum.' },
      { question: 'Erhält MYFUNDBOX einen Anteil an unserem Umsatz?', answer: 'Nein. Es gibt in keinem Tarif eine Umsatzbeteiligung, und Sie starten kostenlos mit bis zu 25 Abonnenten.' },
    ],
  },
  {
    ...EN[1],
    path: `/de${FEATURE_PATHS.api}`,
    locale: 'de',
    title: 'API & Webhooks für die Abo-Abrechnung | MYFUNDBOX',
    description:
      'Verbinden Sie Ihr Produkt per API und Webhooks mit der Abrechnung in MYFUNDBOX: Nutzung für nutzungsbasierte Preise senden und auf Abrechnungsereignisse reagieren.',
    h1: 'API und Webhooks',
    aeoSummary:
      'MYFUNDBOX bietet eine API und Webhooks für Teams, die die Abrechnung mit ihrem eigenen Produkt verbinden wollen. Über die API senden Sie Nutzung für nutzungsbasierte und hybride Preise, über Webhooks erfahren Ihre Systeme sofort von Abrechnungsereignissen. Die API-Dokumentation erhalten Sie auf Anfrage.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'API und Webhooks', href: `/de${FEATURE_PATHS.api}` },
    ],
    sections: [
      {
        heading: 'Was können Sie mit der MYFUNDBOX-API tun?',
        directAnswer:
          'Die API verbindet MYFUNDBOX mit Ihrem Produkt. Der häufigste Grund ist nutzungsbasierte Abrechnung: Ihr Produkt meldet, was jeder Kunde genutzt hat, und MYFUNDBOX bewertet und berechnet es.',
        bullets: [
          'Nutzung pro Kunde senden, für nutzungsbasierte Preise, Mehrverbrauch, Staffel- und Mengenpreise.',
          'Abrechnung und Produkt synchron halten, damit der Leistungsumfang zur bezahlten Leistung passt.',
          'Webhooks bei Abrechnungsereignissen empfangen, damit Produkt, CRM oder Data Warehouse ohne ständiges Abfragen reagieren.',
          'Mit No-Code-Tools kombinieren: Zapier für Workflows und die Salesforce-Integration für CRM-Daten.',
        ],
      },
      {
        heading: 'Wie erhalten Sie Zugang?',
        directAnswer:
          'Die API-Dokumentation ist noch nicht öffentlich. Wir stellen sie Ihrem Team auf Anfrage bereit und helfen bei der ersten Anbindung.',
        numberedSteps: [
          { title: 'Dokumentation anfragen', detail: 'Buchen Sie eine Demo oder kontaktieren Sie uns und sagen Sie, was Sie verbinden möchten.' },
          { title: 'Anbindung planen', detail: 'Wir gehen API und Webhooks mit Ihren Entwicklern für Ihren Anwendungsfall durch, etwa die Nutzungsmeldung.' },
          { title: 'Live gehen', detail: 'Ihr Produkt sendet Nutzung und empfängt Abrechnungsereignisse, MYFUNDBOX übernimmt Rechnungen und Zahlungen.' },
        ],
      },
      {
        heading: 'Brauchen Sie die API für den Start?',
        directAnswer:
          'Nein. Pläne, Preise, Checkout-Links, Zahlungsanbieter und Buchhaltungs-Integrationen richten Sie ohne Code in der MYFUNDBOX-App ein. Die API ist für Teams, die nach Nutzung abrechnen oder Abrechnungsereignisse in eigenen Systemen brauchen.',
      },
    ],
    faqs: [
      { question: 'Gibt es eine öffentliche API-Referenz?', answer: 'Noch nicht. Die API-Dokumentation erhalten Sie auf Anfrage, in einer Demo oder über unsere Kontaktseite.' },
      { question: 'Unterstützt MYFUNDBOX Webhooks?', answer: 'Ja. Webhooks informieren Ihre Systeme über Abrechnungsereignisse, sodass Sie MYFUNDBOX nicht ständig abfragen müssen.' },
      { question: 'Können wir Nutzung aus unserem Produkt senden?', answer: 'Ja. Die Nutzung wird pro Kunde über die API gesendet und nach dem Plan des Kunden bewertet: Inklusivvolumen, Mehrverbrauch, Staffel- oder Mengenpreise.' },
      { question: 'Können auch Nicht-Entwickler andere Tools verbinden?', answer: 'Ja. Zapier deckt Workflow-Automatisierung ab, Salesforce, Zahlungsanbieter und Buchhaltungstools verbinden Sie in der App.' },
    ],
  },
  {
    ...EN[2],
    path: `/de${FEATURE_PATHS.eInvoicing}`,
    locale: 'de',
    title: 'E-Rechnung mit XRechnung & ZUGFeRD | MYFUNDBOX',
    description:
      'MYFUNDBOX stellt E-Rechnungen als XRechnung und ZUGFeRD (Factur-X) aus und behandelt die EU-Umsatzsteuer: richtiger Steuersatz, Reverse Charge und USt-IdNr. auf jeder Rechnung.',
    h1: 'Konforme E-Rechnungen: XRechnung, ZUGFeRD und EU-Umsatzsteuer',
    aeoSummary:
      'MYFUNDBOX stellt Rechnungen in den deutschen E-Rechnungsformaten XRechnung und ZUGFeRD (Factur-X) aus und behandelt die EU-Umsatzsteuer auf jeder Rechnung: den richtigen Steuersatz, Reverse Charge für Geschäftskunden in anderen EU-Ländern und die USt-IdNr. auf der Rechnung. Rechnungen entstehen automatisch für jede Abo- und Nutzungsgebühr.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'E-Rechnung', href: `/de${FEATURE_PATHS.eInvoicing}` },
    ],
    sections: [
      {
        heading: 'Welche Rechnungsformate erstellt MYFUNDBOX?',
        directAnswer:
          'Neben der PDF-Rechnung erstellt MYFUNDBOX die beiden in Deutschland üblichen E-Rechnungsformate, damit Geschäfts- und Behördenkunden Rechnungen erhalten, die ihre Software lesen kann.',
        table: {
          caption: 'Rechnungsformate in MYFUNDBOX',
          headers: ['Format', 'Was es ist', 'Wer es meist verlangt'],
          rows: [
            ['XRechnung', 'Der deutsche E-Rechnungsstandard: strukturierte Rechnungsdaten, die Buchhaltungssoftware direkt liest', 'Öffentliche Auftraggeber in Deutschland und immer mehr Geschäftskunden'],
            ['ZUGFeRD / Factur-X', 'Ein lesbares PDF mit eingebetteten strukturierten Rechnungsdaten in derselben Datei', 'Geschäftskunden, die eine lesbare Rechnung und automatische Verarbeitung wollen'],
            ['PDF-Rechnung', 'Eine klassische Rechnung zum Lesen', 'Privatkunden und Kunden außerhalb der E-Rechnungspflicht'],
          ],
        },
      },
      {
        heading: 'Warum die E-Rechnung für Unternehmen in Deutschland wichtig ist',
        directAnswer:
          'Deutschland stellt B2B-Rechnungen schrittweise auf E-Rechnungen um. Seit dem 1. Januar 2025 muss jedes Unternehmen in Deutschland E-Rechnungen empfangen können. Ab 2027 müssen Unternehmen mit mehr als 800.000 € Vorjahresumsatz sie ausstellen, ab 2028 alle Unternehmen. Ein einfaches PDF gilt nicht mehr als E-Rechnung. Prüfen Sie die Regeln für Ihr Unternehmen mit Ihrer Steuerberatung.',
        bullets: [
          'Kunden, die XRechnung oder ZUGFeRD bereits verarbeiten, buchen Ihre Rechnungen ohne Abtippen.',
          'Öffentliche Auftraggeber in Deutschland erwarten die XRechnung.',
          'Mit MYFUNDBOX sind Sie bereit, wenn die Pflicht zur Ausstellung von E-Rechnungen für Sie gilt.',
        ],
      },
      {
        heading: 'Wie behandelt MYFUNDBOX die EU-Umsatzsteuer?',
        directAnswer:
          'Jede Rechnung trägt die steuerliche Behandlung, die zum Kunden passt, damit Abo- und Nutzungsrechnungen EU-weit stimmen.',
        bullets: [
          'Der richtige Umsatzsteuersatz für den Kunden.',
          'Reverse Charge für Geschäftskunden in anderen EU-Ländern, mit dem vorgeschriebenen Hinweis auf der Rechnung.',
          'Ihre USt-IdNr. und die Ihres Kunden auf der Rechnung.',
          'Avalara steht als Integration für die Steuerberechnung zur Verfügung.',
        ],
      },
      {
        heading: 'Vom Abonnement zur E-Rechnung',
        directAnswer: 'Rechnungen entstehen aus der Abrechnung selbst, es gibt also keinen separaten Rechnungsschritt.',
        numberedSteps: [
          { title: 'Abrechnen', detail: 'Ein Abonnement verlängert sich oder Nutzung wird bewertet, und MYFUNDBOX erstellt die Rechnung automatisch.' },
          { title: 'Umsatzsteuer anwenden', detail: 'Der richtige Satz oder Reverse Charge wird angewendet, mit USt-IdNr. auf der Rechnung.' },
          { title: 'Zustellen und einziehen', detail: 'Die Rechnung geht als PDF, XRechnung oder ZUGFeRD raus, die Zahlung wird über Ihren Zahlungsanbieter eingezogen.' },
        ],
      },
    ],
    faqs: [
      { question: 'Erstellt MYFUNDBOX XRechnungen?', answer: 'Ja. MYFUNDBOX erstellt Rechnungen im Format XRechnung, dem deutschen E-Rechnungsstandard.' },
      { question: 'Unterstützt MYFUNDBOX ZUGFeRD und Factur-X?', answer: 'Ja. ZUGFeRD-Rechnungen, auch Factur-X genannt, verbinden ein lesbares PDF mit strukturierten Rechnungsdaten in einer Datei.' },
      { question: 'Wie wird Reverse Charge behandelt?', answer: 'Für Geschäftskunden in einem anderen EU-Land wird die Rechnung nach dem Reverse-Charge-Verfahren ohne Umsatzsteuer ausgestellt, mit Hinweis und beiden USt-IdNr. auf der Rechnung.' },
      { question: 'Erhalten auch nutzungsbasierte Gebühren eine E-Rechnung?', answer: 'Ja. Nutzung, Mehrverbrauch und Abo-Gebühren werden gemeinsam abgerechnet, in denselben Formaten und mit derselben Umsatzsteuerbehandlung.' },
      { question: 'Ist eine PDF-Rechnung eine E-Rechnung?', answer: 'Nein. Nach deutschen Regeln muss eine E-Rechnung strukturierte Daten enthalten, wie XRechnung und ZUGFeRD. Ein einfaches PDF gilt als „sonstige Rechnung“.' },
    ],
  },
  {
    ...EN[3],
    path: `/de${FEATURE_PATHS.crm}`,
    locale: 'de',
    title: 'Salesforce-CRM-Integration | MYFUNDBOX',
    description:
      'Verbinden Sie MYFUNDBOX mit Salesforce und synchronisieren Sie Kunden- und Abrechnungsdaten, damit Vertrieb und Finanzen vom Abschluss bis zur bezahlten Rechnung mit denselben Daten arbeiten.',
    h1: 'Salesforce-Integration',
    aeoSummary:
      'MYFUNDBOX verbindet sich mit Salesforce und synchronisiert Kunden- und Abrechnungsdaten, sodass Ihr CRM zeigt, was jeder Kunde abonniert hat und was ihm berechnet wird. Deals werden in Salesforce abgeschlossen; Abonnements, Rechnungen und Zahlungen laufen in MYFUNDBOX, und Vertrieb und Finanzen arbeiten mit denselben Daten.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'Integrationen', href: '/de/integrations/payment-gateways' },
      { label: 'CRM und Salesforce', href: `/de${FEATURE_PATHS.crm}` },
    ],
    sections: [
      {
        heading: 'Was leistet die Salesforce-Integration?',
        directAnswer:
          'Sie synchronisiert Kunden- und Abrechnungsdaten zwischen Salesforce und MYFUNDBOX, damit niemand Accounts oder Abrechnungsdetails von einem System ins andere kopieren muss.',
        bullets: [
          'Accounts und Opportunities in Salesforce werden Kunden und Abrechnung in MYFUNDBOX zugeordnet.',
          'Abrechnungs-Trigger machen aus einer gewonnenen Opportunity eine wiederkehrende Abrechnung, ohne manuelle Übergabe.',
          'Der Vertrieb sieht Abonnements, Rechnungen und Zahlungen im CRM, die Finanzabteilung sieht den Deal hinter jedem Abonnement.',
          'Passt zu Quote-to-Cash: Angebot und Vertrag in Ihren Vertriebstools, alles nach der Unterschrift in MYFUNDBOX.',
        ],
      },
      {
        heading: 'Wie verbinden Sie Salesforce?',
        directAnswer: 'Die Verbindung richten Sie ohne Code in der MYFUNDBOX-App ein.',
        numberedSteps: [
          { title: 'Integrationen öffnen', detail: 'Gehen Sie in MYFUNDBOX zu Integrationen, dann CRM und Vertriebstools, und wählen Sie Salesforce.' },
          { title: 'Salesforce autorisieren', detail: 'Klicken Sie auf Verbinden und melden Sie sich an, um Ihr Salesforce-Konto zu autorisieren.' },
          { title: 'Daten zuordnen', detail: 'Ordnen Sie Opportunities, Accounts und Abrechnungs-Trigger zu, um die Übergabe an die Abrechnung zu automatisieren.' },
        ],
      },
      {
        heading: 'Mit welchen weiteren Tools verbindet sich MYFUNDBOX?',
        directAnswer:
          'Salesforce ergänzt die Integrationen für Zahlungen, Buchhaltung, Steuern und Automatisierung, damit der gesamte Umsatzfluss verbunden ist.',
        table: {
          caption: 'MYFUNDBOX-Integrationen nach Kategorie',
          headers: ['Kategorie', 'Integrationen', 'Status'],
          rows: [
            ['CRM', 'Salesforce, HubSpot, Pipedrive', 'Verfügbar'],
            ['Zahlungen', 'Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment, Stripe Invoicing', 'Verfügbar'],
            ['Buchhaltung', 'QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active, WISO Buhl', 'Verfügbar'],
            ['Buchhaltung', 'DATEV', 'Demnächst'],
            ['Steuern', 'Avalara', 'Verfügbar'],
            ['Automatisierung', 'Zapier', 'Verfügbar'],
            ['Eigene Systeme', 'API und Webhooks (Dokumentation auf Anfrage)', 'Verfügbar'],
          ],
        },
      },
    ],
    faqs: [
      { question: 'Ist die Salesforce-Integration schon verfügbar?', answer: 'Ja. Salesforce ist eine verfügbare Integration, die Sie in der MYFUNDBOX-App verbinden.' },
      { question: 'Welche Daten werden synchronisiert?', answer: 'Kunden- und Abrechnungsdaten. Bei der Einrichtung ordnen Sie Salesforce-Accounts, Opportunities und Abrechnungs-Trigger zu; in einer Demo gehen wir die Zuordnung für Ihre Organisation durch.' },
      { question: 'Ist DATEV verfügbar?', answer: 'DATEV kommt demnächst. Heute gehen bezahlte Rechnungen per Integration an QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active oder WISO Buhl.' },
      { question: 'Bedeuten Integrationen offizielle Partnerschaften?', answer: 'Nein. Integrationen sind keine offiziellen Partnerschaften, sofern nicht anders angegeben.' },
    ],
  },
];

export const FEATURE_PAGES: PageMetadataEntry[] = [...EN, ...DE];
