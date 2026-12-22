import type { PageMetadataEntry } from './pagesRegistry';
import { SITE_CONFIG } from './siteConfig';
import { HOSTING } from './hosting';

/**
 * Registry entries for the Phase 3A addendum pages (2026-11-27), EN + DE.
 * Rendered by src/pages/StrategicPage.tsx; body copy and evidence notes in strategicContent.ts.
 * The /security entry replaces the legacy revenue-recognition version, which contained
 * unverified claims (AES-256, immutable audit logs, SSO tier) and [ADD]/[CONFIRM] placeholders.
 */

const AUTHOR = SITE_CONFIG.authors[0].id;
const UPDATED = '2026-11-27';

const EN: PageMetadataEntry[] = [
  {
    path: '/quote-to-cash',
    category: 'product',
    locale: 'en',
    title: 'Quote-to-Cash Workflow | MYFUNDBOX',
    description:
      'How MYFUNDBOX supports the quote-to-cash workflow: subscriptions, billing, invoices, payments and dunning in MYFUNDBOX, accounting through integrations.',
    h1: 'Quote-to-Cash, step by step',
    aeoSummary:
      'MYFUNDBOX handles the revenue steps after a deal is agreed: subscriptions, recurring, one-time and quantity-based billing, invoices, payment collection through your connected providers, and automatic retries of failed card payments. Accounting is connected through integrations. Quotes and contracts stay in your own sales tools.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Quote-to-Cash', href: '/quote-to-cash' },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.85,
    sections: [
      {
        heading: 'Which quote-to-cash steps does MYFUNDBOX handle?',
        directAnswer:
          'Subscription, billing, invoicing and dunning happen in MYFUNDBOX. Payments are managed in MYFUNDBOX and processed by your connected payment provider. Accounting is connected through integrations. Quote and contract happen in your existing tools.',
        table: {
          caption: 'Quote-to-Cash: where each step happens',
          headers: ['Step', 'Where it happens'],
          rows: [
            ['Quote', 'Your existing sales tools, such as Salesforce, HubSpot or Pipedrive (integrations available)'],
            ['Contract', 'Your existing contract or e-signature process'],
            ['Subscription', 'MYFUNDBOX'],
            ['Billing & usage rating', 'MYFUNDBOX (recurring, one-time, quantity-based and usage-based charges, with included usage, overage, tiered and volume prices)'],
            ['Invoice', 'MYFUNDBOX (PDF, XRechnung or ZUGFeRD, with EU VAT and reverse charge)'],
            ['Payment', 'MYFUNDBOX with your payment provider (Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment, Stripe Invoicing)'],
            ['Dunning', 'MYFUNDBOX (automatic retries of failed card payments)'],
            ['Accounting', 'Integrations: QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active, WISO Buhl (DATEV coming soon)'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Does MYFUNDBOX create quotes and contracts?',
        answer:
          'No. Quotes and contracts are handled in your existing sales and contract tools. The plans and prices you sell are set up in MYFUNDBOX, and the agreed plan, quantity and billing interval become the subscription.',
      },
      {
        question: 'Can MYFUNDBOX bill per user, licence or unit?',
        answer:
          'Yes. Subscriptions can be priced per quantity, such as users, licences, units, machines or sites, so the amount billed follows each customer’s subscribed quantity.',
      },
      {
        question: 'Who processes the payments?',
        answer:
          'Your connected payment provider, for example Stripe, GoCardless, Mollie, PayPal or Checkout.com. MYFUNDBOX manages the subscriptions, invoices and failed-payment follow-up around those payments.',
      },
      {
        question: 'How does billing data reach accounting?',
        answer:
          'Through MYFUNDBOX’s accounting integrations: QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active and WISO Buhl. A DATEV integration is coming soon. What is transferred differs by integration, and we show it for your setup in a demo.',
      },
    ],
  },
  {
    path: '/integrations/payment-gateways',
    category: 'product',
    locale: 'en',
    title: 'Payment Gateway Integrations | MYFUNDBOX',
    description:
      'Connect Stripe, GoCardless, Mollie, PayPal, Adyen and more to MYFUNDBOX, and manage subscriptions, invoices and failed-payment follow-up in one place.',
    h1: 'Payment gateway integrations',
    aeoSummary:
      'MYFUNDBOX connects to Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment and Stripe Invoicing. You can connect more than one provider and offer card, SEPA Direct Debit, iDEAL, ACH, bank transfer and open banking through them. Your payment provider processes each payment; MYFUNDBOX manages the billing around it.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Payment gateways', href: '/integrations/payment-gateways' },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.8,
    sections: [
      {
        heading: 'Which payment gateways work with MYFUNDBOX?',
        directAnswer: 'Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment and Stripe Invoicing. You can connect several and manage them in one place.',
        bullets: [
          'Payment methods through your providers: card, SEPA Direct Debit, iDEAL, ACH, bank transfer and open banking.',
          'Available methods, currencies and authentication depend on the provider, your region and your configuration.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I connect more than one payment gateway?',
        answer: 'Yes. You can connect several providers and manage subscriptions, invoices and failed-payment follow-up in MYFUNDBOX, whichever provider collects the payment.',
      },
      {
        question: 'Does MYFUNDBOX process card payments itself?',
        answer: 'No. Payments are processed by the payment provider you connect. MYFUNDBOX manages the billing around them.',
      },
      {
        question: 'My provider is not listed. Can I still use it?',
        answer: 'Our integration directory lists further providers. Ask our team whether yours is available for your region and plan before you rely on it.',
      },
    ],
  },
  {
    path: '/integrations/accounting',
    category: 'product',
    locale: 'en',
    title: 'Accounting Integrations, DATEV Coming Soon | MYFUNDBOX',
    description:
      'Connect MYFUNDBOX billing to QuickBooks, Xero, sevdesk, Lexware Office and 8 more accounting tools, plus Avalara for tax. DATEV is coming soon.',
    h1: 'Accounting integrations, with DATEV coming soon',
    aeoSummary:
      'MYFUNDBOX connects subscription billing to QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active and WISO Buhl, with Avalara for tax calculation and Zapier for workflow automation. A DATEV integration is coming soon. Billing stays in MYFUNDBOX; your accounting tool or tax adviser completes the bookkeeping. What each integration transfers differs by tool.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Accounting integrations', href: '/integrations/accounting' },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.8,
    sections: [
      {
        heading: 'Which accounting tools does MYFUNDBOX connect to?',
        directAnswer: 'QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active and WISO Buhl today, with DATEV coming soon. Avalara covers tax calculation and Zapier covers workflow automation. For CRM, customer and billing data syncs with Salesforce, HubSpot or Pipedrive.',
      },
      {
        heading: 'When is DATEV available?',
        directAnswer:
          'The DATEV integration is coming soon. Once it is live, you bill in MYFUNDBOX, billing is handed over through the DATEV integration, and you or your tax adviser complete the bookkeeping in DATEV. Until then, use Lexware Office, sevdesk, QuickBooks, Xero, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active or WISO Buhl.',
      },
    ],
    faqs: [
      {
        question: 'Does MYFUNDBOX work with DATEV?',
        answer:
          'Not yet: a DATEV integration is coming soon. Today, paid invoices go to Lexware Office, sevdesk, QuickBooks, Xero, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active or WISO Buhl through an integration. Tell us in a demo if you work with DATEV and we will keep you updated.',
      },
      {
        question: 'Do I still need my accounting software?',
        answer: 'Yes. MYFUNDBOX handles subscriptions, billing and payments. Your accounting tool or tax adviser completes the bookkeeping.',
      },
      {
        question: 'Do all accounting integrations transfer the same data?',
        answer: 'No. What is transferred differs by integration. Each integration page describes its scope, and we can walk through it for your setup.',
      },
    ],
  },
  {
    path: '/integrations/cloud',
    category: 'product',
    locale: 'en',
    title: 'Cloud Ecosystem: Google Cloud & Microsoft Azure | MYFUNDBOX',
    description:
      'MYFUNDBOX runs on Google Cloud with data stored in Frankfurt, EU, and is available on Microsoft Azure Marketplace. Each relationship is stated separately.',
    h1: 'Cloud ecosystem: Google Cloud and Microsoft Azure',
    aeoSummary:
      'MYFUNDBOX runs on Google Cloud, with data stored in Frankfurt, in the EU, and is available on Microsoft Azure Marketplace. These are different relationships: cloud hosting with Google Cloud and marketplace availability with Microsoft. MYFUNDBOX does not claim a formal partnership with either provider on this website.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Cloud ecosystem', href: '/integrations/cloud' },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.75,
    sections: [
      {
        heading: 'How does MYFUNDBOX work with Google Cloud and Microsoft Azure?',
        directAnswer: 'Google Cloud hosts MYFUNDBOX (data stored in Frankfurt, EU). Microsoft Azure Marketplace is where organisations can find and buy MYFUNDBOX.',
        table: {
          caption: 'Cloud relationships',
          headers: ['Provider', 'Cloud hosting', 'Marketplace availability', 'Technical integration', 'Formal partnership'],
          rows: [
            ['Google Cloud', 'Yes', 'Not claimed', 'Not claimed', 'Not claimed'],
            ['Microsoft Azure', 'Not claimed', 'Yes', 'Not claimed', 'Not claimed'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Where is MYFUNDBOX data stored?',
        answer: HOSTING.sentence.en,
      },
      {
        question: 'Can I buy MYFUNDBOX through Microsoft?',
        answer: 'MYFUNDBOX is available on Microsoft Azure Marketplace, for organisations that discover and buy software through Microsoft.',
      },
      {
        question: 'Does MYFUNDBOX hold partner status with Google or Microsoft?',
        answer:
          'This website does not claim a formal partner status with Google or Microsoft. It states only cloud hosting on Google Cloud and availability on Azure Marketplace.',
      },
    ],
  },
  {
    path: '/security',
    category: 'security',
    locale: 'en',
    title: 'Security, Trust & Compliance | MYFUNDBOX',
    description:
      'Certifications, compliance practices, security features and technical capabilities at MYFUNDBOX, listed separately: EU data storage in Frankfurt, two-factor authentication and 3D Secure.',
    h1: 'Trust & compliance',
    aeoSummary:
      'MYFUNDBOX stores data in Frankfurt, in the EU, runs on Google Cloud, offers two-factor authentication, and supports 3D Secure for card payments where your payment provider and the card issuer support it. Payments are processed by your connected provider. Certifications are listed only once their documents can be shared.',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Trust & compliance', href: '/security' },
    ],
    lastUpdated: UPDATED,
    authorId: AUTHOR,
    priority: 0.85,
    sections: [
      {
        heading: 'How does MYFUNDBOX separate certifications from security features?',
        directAnswer:
          'A certification, a compliance practice, a security feature and a technical capability are listed separately, so each statement means exactly what it says.',
        table: {
          caption: 'Trust & compliance at MYFUNDBOX',
          headers: ['Type', 'What applies'],
          rows: [
            ['Certifications & attestations', 'Listed only once the certificate or attestation report can be shared'],
            ['Compliance practices', 'Data stored in Frankfurt, EU; privacy policy and data processing agreement published'],
            ['Security features', 'Two-factor authentication; 3D Secure where provider and card issuer support it'],
            ['Technical capabilities', 'Payments processed by your connected provider; hosted on Google Cloud'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Where is my data stored?',
        answer: HOSTING.sentence.en,
      },
      {
        question: 'Does MYFUNDBOX support 3D Secure?',
        answer: 'Yes, for card payments, where your payment provider and the card issuer support it. Availability depends on the provider, the card issuer and your configuration.',
      },
      {
        question: 'Which certifications does MYFUNDBOX hold?',
        answer:
          'We list a certification on this page once its certificate or attestation report can be shared. If your procurement process needs one, ask our team for the current status.',
      },
      {
        question: 'Can I get a data processing agreement?',
        answer: 'Our data processing agreement is published on our legal pages. Contact our team if you have questions about it.',
      },
    ],
  },
];

const DE: PageMetadataEntry[] = [
  {
    ...EN[0],
    path: '/de/quote-to-cash',
    locale: 'de',
    title: 'Quote-to-Cash-Prozess | MYFUNDBOX',
    description:
      'Wie MYFUNDBOX den Quote-to-Cash-Prozess unterstützt: Abonnements, Abrechnung, Rechnungen, Zahlungen und Mahnwesen in MYFUNDBOX, Buchhaltung über Integrationen.',
    h1: 'Quote-to-Cash, Schritt für Schritt',
    aeoSummary:
      'MYFUNDBOX übernimmt die Umsatzschritte nach dem vereinbarten Deal: Abonnements, wiederkehrende, einmalige und mengenbasierte Abrechnung, Rechnungen, Zahlungseinzug über Ihre verbundenen Anbieter und die automatische Wiederholung fehlgeschlagener Kartenzahlungen. Die Buchhaltung ist über Integrationen angebunden. Angebote und Verträge bleiben in Ihren Vertriebstools.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'Quote-to-Cash', href: '/de/quote-to-cash' },
    ],
    sections: [
      {
        heading: 'Welche Quote-to-Cash-Schritte übernimmt MYFUNDBOX?',
        directAnswer:
          'Abonnement, Abrechnung, Rechnungsstellung und Mahnwesen finden in MYFUNDBOX statt. Zahlungen werden in MYFUNDBOX gesteuert und von Ihrem verbundenen Zahlungsanbieter abgewickelt. Die Buchhaltung ist über Integrationen angebunden. Angebot und Vertrag finden in Ihren bestehenden Tools statt.',
        table: {
          caption: 'Quote-to-Cash: wo jeder Schritt stattfindet',
          headers: ['Schritt', 'Wo er stattfindet'],
          rows: [
            ['Angebot', 'Ihre bestehenden Vertriebstools'],
            ['Vertrag', 'Ihr bestehender Vertrags- oder E-Signatur-Prozess'],
            ['Abonnement', 'MYFUNDBOX'],
            ['Abrechnung & Nutzungsbewertung', 'MYFUNDBOX (wiederkehrende, einmalige und mengenbasierte Beträge)'],
            ['Rechnung', 'MYFUNDBOX'],
            ['Zahlung', 'MYFUNDBOX mit Ihrem Zahlungsanbieter (Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment, Stripe Invoicing)'],
            ['Mahnwesen', 'MYFUNDBOX (automatische Wiederholung fehlgeschlagener Kartenzahlungen)'],
            ['Buchhaltung', 'Integrationen: QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active, WISO Buhl (DATEV demnächst)'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Erstellt MYFUNDBOX Angebote und Verträge?',
        answer:
          'Nein. Angebote und Verträge laufen über Ihre bestehenden Vertriebs- und Vertragstools. Die Tarife und Preise, die Sie verkaufen, sind in MYFUNDBOX angelegt, und vereinbarter Tarif, Menge und Abrechnungsintervall werden zum Abonnement.',
      },
      {
        question: 'Kann MYFUNDBOX pro Nutzer, Lizenz oder Einheit abrechnen?',
        answer:
          'Ja. Abonnements lassen sich nach Menge bepreisen, etwa nach Nutzern, Lizenzen, Einheiten, Maschinen oder Standorten, sodass der Betrag der abonnierten Menge jedes Kunden folgt.',
      },
      {
        question: 'Wer wickelt die Zahlungen ab?',
        answer:
          'Ihr verbundener Zahlungsanbieter, etwa Stripe, GoCardless, Mollie, PayPal oder Checkout.com. MYFUNDBOX steuert Abonnements, Rechnungen und die Nachverfolgung fehlgeschlagener Zahlungen rund um diese Zahlungen.',
      },
      {
        question: 'Wie gelangen Abrechnungsdaten in die Buchhaltung?',
        answer:
          'Über die Buchhaltungs-Integrationen von MYFUNDBOX: QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active und WISO Buhl. Eine DATEV-Integration folgt demnächst. Was übertragen wird, unterscheidet sich je Integration; wir zeigen es für Ihr Setup in einer Demo.',
      },
    ],
  },
  {
    ...EN[1],
    path: '/de/integrations/payment-gateways',
    locale: 'de',
    title: 'Payment-Gateway-Integrationen | MYFUNDBOX',
    description:
      'Verbinden Sie Stripe, GoCardless, Mollie, PayPal, Adyen und weitere mit MYFUNDBOX und steuern Sie Abonnements, Rechnungen und fehlgeschlagene Zahlungen an einem Ort.',
    h1: 'Zahlungsanbieter-Integrationen',
    aeoSummary:
      'MYFUNDBOX verbindet sich mit Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment und Stripe Invoicing. Sie können mehrere Anbieter verbinden und darüber Karte, SEPA-Lastschrift, iDEAL, ACH, Überweisung und Open Banking anbieten. Ihr Zahlungsanbieter wickelt jede Zahlung ab; MYFUNDBOX steuert die Abrechnung drumherum.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'Zahlungsanbieter', href: '/de/integrations/payment-gateways' },
    ],
    sections: [
      {
        heading: 'Welche Zahlungsanbieter funktionieren mit MYFUNDBOX?',
        directAnswer: 'Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment und Stripe Invoicing. Sie können mehrere verbinden und an einem Ort steuern.',
        bullets: [
          'Zahlarten über Ihre Anbieter: Karte, SEPA-Lastschrift, iDEAL, ACH, Überweisung und Open Banking.',
          'Verfügbare Zahlarten, Währungen und Authentifizierung hängen von Anbieter, Region und Konfiguration ab.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kann ich mehr als einen Zahlungsanbieter verbinden?',
        answer: 'Ja. Sie können mehrere Anbieter verbinden und Abonnements, Rechnungen und die Nachverfolgung fehlgeschlagener Zahlungen in MYFUNDBOX steuern, egal welcher Anbieter einzieht.',
      },
      {
        question: 'Wickelt MYFUNDBOX Kartenzahlungen selbst ab?',
        answer: 'Nein. Zahlungen wickelt der Zahlungsanbieter ab, den Sie verbinden. MYFUNDBOX steuert die Abrechnung drumherum.',
      },
      {
        question: 'Mein Anbieter ist nicht aufgeführt. Kann ich ihn trotzdem nutzen?',
        answer: 'Unser Integrationsverzeichnis listet weitere Anbieter. Fragen Sie unser Team, ob Ihrer für Ihre Region und Ihren Tarif verfügbar ist, bevor Sie damit planen.',
      },
    ],
  },
  {
    ...EN[2],
    path: '/de/integrations/accounting',
    locale: 'de',
    title: 'Accounting-Integrationen, DATEV demnächst | MYFUNDBOX',
    description:
      'MYFUNDBOX-Abrechnung mit QuickBooks, Xero, sevdesk, Lexware Office und 8 weiteren Buchhaltungstools verbinden, dazu Avalara. DATEV folgt demnächst.',
    h1: 'Buchhaltungs-Integrationen, DATEV demnächst',
    aeoSummary:
      'MYFUNDBOX verbindet die Abo-Abrechnung mit QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active und WISO Buhl, dazu Avalara für die Steuerberechnung und Zapier für Workflow-Automatisierung. Eine DATEV-Integration folgt demnächst. Die Abrechnung bleibt in MYFUNDBOX; Ihre Buchhaltungssoftware oder Steuerkanzlei schließt die Buchhaltung ab. Was übertragen wird, unterscheidet sich je Tool.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'Buchhaltungs-Integrationen', href: '/de/integrations/accounting' },
    ],
    sections: [
      {
        heading: 'Mit welcher Buchhaltungssoftware verbindet sich MYFUNDBOX?',
        directAnswer: 'Heute QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active und WISO Buhl, DATEV folgt demnächst. Avalara übernimmt die Steuerberechnung, Zapier die Workflow-Automatisierung. Im CRM synchronisieren Kunden- und Abrechnungsdaten mit Salesforce, HubSpot oder Pipedrive.',
      },
      {
        heading: 'Wann ist DATEV verfügbar?',
        directAnswer:
          'Die DATEV-Integration kommt demnächst. Danach rechnen Sie in MYFUNDBOX ab, die Abrechnung wird über die DATEV-Integration übergeben, und Sie oder Ihre Steuerkanzlei buchen in DATEV. Bis dahin nutzen Sie Lexware Office, sevdesk, QuickBooks, Xero, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active oder WISO Buhl.',
      },
    ],
    faqs: [
      {
        question: 'Funktioniert MYFUNDBOX mit DATEV?',
        answer:
          'Noch nicht: Eine DATEV-Integration folgt demnächst. Heute gehen bezahlte Rechnungen per Integration an Lexware Office, sevdesk, QuickBooks, Xero, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active oder WISO Buhl. Sagen Sie uns in einer Demo, dass Sie mit DATEV arbeiten, dann halten wir Sie auf dem Laufenden.',
      },
      {
        question: 'Brauche ich meine Buchhaltungssoftware weiterhin?',
        answer: 'Ja. MYFUNDBOX übernimmt Abonnements, Abrechnung und Zahlungen. Ihre Buchhaltungssoftware oder Steuerkanzlei schließt die Buchhaltung ab.',
      },
      {
        question: 'Übertragen alle Buchhaltungs-Integrationen dieselben Daten?',
        answer: 'Nein. Was übertragen wird, unterscheidet sich je Integration. Jede Integrationsseite beschreibt ihren Umfang, und wir gehen ihn gern für Ihr Setup durch.',
      },
    ],
  },
  {
    ...EN[3],
    path: '/de/integrations/cloud',
    locale: 'de',
    title: 'Cloud-Ökosystem: Google Cloud & Microsoft Azure | MYFUNDBOX',
    description:
      'MYFUNDBOX läuft auf Google Cloud mit Datenspeicherung in Frankfurt (EU) und ist im Microsoft Azure Marketplace verfügbar. Jede Beziehung wird getrennt angegeben.',
    h1: 'Cloud-Ökosystem: Google Cloud und Microsoft Azure',
    aeoSummary:
      'MYFUNDBOX läuft auf Google Cloud, mit Datenspeicherung in Frankfurt in der EU, und ist im Microsoft Azure Marketplace verfügbar. Das sind unterschiedliche Beziehungen: Cloud-Hosting bei Google Cloud und Marketplace-Verfügbarkeit bei Microsoft. Eine formelle Partnerschaft mit einem der Anbieter wird auf dieser Website nicht beansprucht.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'Cloud-Ökosystem', href: '/de/integrations/cloud' },
    ],
    sections: [
      {
        heading: 'Wie arbeitet MYFUNDBOX mit Google Cloud und Microsoft Azure?',
        directAnswer: 'Google Cloud hostet MYFUNDBOX (Datenspeicherung in Frankfurt, EU). Im Microsoft Azure Marketplace können Organisationen MYFUNDBOX finden und beziehen.',
        table: {
          caption: 'Cloud-Beziehungen',
          headers: ['Anbieter', 'Cloud-Hosting', 'Marketplace-Verfügbarkeit', 'Technische Integration', 'Formelle Partnerschaft'],
          rows: [
            ['Google Cloud', 'Ja', 'Nicht beansprucht', 'Nicht beansprucht', 'Nicht beansprucht'],
            ['Microsoft Azure', 'Nicht beansprucht', 'Ja', 'Nicht beansprucht', 'Nicht beansprucht'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Wo werden die Daten von MYFUNDBOX gespeichert?',
        answer: HOSTING.sentence.de,
      },
      {
        question: 'Kann ich MYFUNDBOX über Microsoft beziehen?',
        answer: 'MYFUNDBOX ist im Microsoft Azure Marketplace verfügbar, für Organisationen, die Software über Microsoft finden und beziehen.',
      },
      {
        question: 'Hat MYFUNDBOX einen Partnerstatus bei Google oder Microsoft?',
        answer:
          'Diese Website beansprucht keinen formellen Partnerstatus bei Google oder Microsoft. Sie nennt nur das Cloud-Hosting auf Google Cloud und die Verfügbarkeit im Azure Marketplace.',
      },
    ],
  },
  {
    ...EN[4],
    path: '/de/security',
    locale: 'de',
    title: 'Security, Vertrauen & Compliance | MYFUNDBOX',
    description:
      'Zertifizierungen, Compliance-Praktiken, Sicherheitsfunktionen und technische Merkmale bei MYFUNDBOX, getrennt aufgeführt: Datenspeicherung in Frankfurt, Zwei-Faktor-Authentifizierung und 3D Secure.',
    h1: 'Vertrauen & Compliance',
    aeoSummary:
      'MYFUNDBOX speichert Daten in Frankfurt in der EU, läuft auf Google Cloud, bietet Zwei-Faktor-Authentifizierung und unterstützt 3D Secure bei Kartenzahlungen, sofern Zahlungsanbieter und kartenausgebende Bank es unterstützen. Zahlungen wickelt Ihr verbundener Anbieter ab. Zertifizierungen werden erst aufgeführt, wenn ihre Dokumente geteilt werden können.',
    breadcrumbs: [
      { label: 'Startseite', href: '/de' },
      { label: 'Vertrauen & Compliance', href: '/de/security' },
    ],
    sections: [
      {
        heading: 'Wie trennt MYFUNDBOX Zertifizierungen von Sicherheitsfunktionen?',
        directAnswer:
          'Zertifizierung, Compliance-Praxis, Sicherheitsfunktion und technisches Merkmal werden getrennt aufgeführt, damit jede Aussage genau das bedeutet, was sie sagt.',
        table: {
          caption: 'Vertrauen & Compliance bei MYFUNDBOX',
          headers: ['Art', 'Was zutrifft'],
          rows: [
            ['Zertifizierungen & Testate', 'Erst aufgeführt, wenn Zertifikat oder Prüfbericht geteilt werden kann'],
            ['Compliance-Praktiken', 'Datenspeicherung in Frankfurt, EU; Datenschutzerklärung und AV-Vertrag veröffentlicht'],
            ['Sicherheitsfunktionen', 'Zwei-Faktor-Authentifizierung; 3D Secure, sofern Anbieter und Bank es unterstützen'],
            ['Technische Merkmale', 'Zahlungen über Ihren verbundenen Anbieter; Hosting auf Google Cloud'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Wo werden meine Daten gespeichert?',
        answer: HOSTING.sentence.de,
      },
      {
        question: 'Unterstützt MYFUNDBOX 3D Secure?',
        answer: 'Ja, bei Kartenzahlungen, sofern Zahlungsanbieter und kartenausgebende Bank es unterstützen. Die Verfügbarkeit hängt von Anbieter, Bank und Konfiguration ab.',
      },
      {
        question: 'Welche Zertifizierungen hat MYFUNDBOX?',
        answer:
          'Wir führen eine Zertifizierung auf dieser Seite auf, sobald Zertifikat oder Prüfbericht geteilt werden kann. Wenn Ihr Einkaufsprozess eine benötigt, fragen Sie unser Team nach dem aktuellen Stand.',
      },
      {
        question: 'Kann ich einen Auftragsverarbeitungsvertrag erhalten?',
        answer: 'Unser Auftragsverarbeitungsvertrag ist auf unseren Rechtsseiten veröffentlicht. Bei Fragen dazu wenden Sie sich an unser Team.',
      },
    ],
  },
];

export const STRATEGIC_PAGES: PageMetadataEntry[] = [...EN, ...DE];
