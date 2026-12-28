import React, { useState } from 'react';
import { PLAN_PRICES, PRICE_TAX_NOTE } from '../data/pricing';
import { formatEUR } from '../utils/formatting';
import { inLocale } from '../data/legacyPageEnglish';
import {
  Check,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Info,
} from 'lucide-react';
import type { PageMetadataEntry } from '../data/pagesRegistry';
import { useRouter } from '../context/RouterContext';
import { useLocalHref } from '../utils/navLinks';
import { APP_LINKS } from '../data/siteConfig';
import {
  BreadcrumbNav,
  AuthorMetaLine,
  FAQSection,
} from '../components/ReusableBlocks';
import { SubscriptionSavingsCalculator } from '../components/SubscriptionSavingsCalculator';

export function PricingPage({ page }: { page: PageMetadataEntry }) {
  const { locale, navigate } = useRouter();
  const l = inLocale(locale);
  const localHref = useLocalHref();
  const [annualBilling, setAnnualBilling] = useState<boolean>(true);

  const plans = [
    {
      name: 'Free',
      tagline: locale === 'de' ? 'Für den Start und für neue Produkte' : 'Perfect for new launches and side products',
      price: PLAN_PRICES.free,
      subscribers: locale === 'de' ? 'Bis zu 25 aktive Abonnenten' : 'Up to 25 active subscribers',
      features: [
        locale === 'de' ? 'Mehrere Zahlungsanbieter (Stripe, GoCardless, PayPal, Mollie)' : 'Multi-Gateway (Stripe, GoCardless, PayPal, Mollie)',
        locale === 'de' ? 'Checkout-Seite und Zahlungslinks' : 'Hosted Checkout & Pay Links',
        locale === 'de' ? 'Automatische Rechnungen mit Umsatzsteuer für die EU' : 'Automated Invoicing & EU VAT',
        locale === 'de' ? 'Keine Umsatzbeteiligung' : '0% revenue cut by MYFUNDBOX',
        locale === 'de' ? 'Support per E-Mail' : 'Standard email support',
      ],
      popular: false,
      ctaText: locale === 'de' ? 'Kostenlos starten' : 'Start for free',
      ctaHref: APP_LINKS.signUp,
    },
    {
      name: 'Professional',
      tagline: locale === 'de' ? 'Für wachsende SaaS- und Abo-Unternehmen' : 'For growing SaaS and subscription businesses',
      price: PLAN_PRICES.professional,
      subscribers: locale === 'de' ? 'Bis zu 500 aktive Abonnenten' : 'Up to 500 active subscribers',
      features: [
        locale === 'de' ? 'Alles aus Free' : 'Everything in Free',
        locale === 'de' ? 'Checkout unter Ihrer eigenen Domain' : 'Custom domain for hosted checkout',
        locale === 'de' ? 'Smart Dunning: neuer Einzug bei fehlgeschlagener Kartenzahlung' : 'Smart Dunning & card retry recovery',
        locale === 'de' ? 'Kundenportal My Portal in Ihrem Design' : 'White-labeled customer self-service portal',
        locale === 'de' ? 'Bevorzugter Support per E-Mail und Chat' : 'Priority support (email & chat)',
        locale === 'de' ? 'Keine Umsatzbeteiligung' : '0% revenue cut',
      ],
      popular: true,
      ctaText: locale === 'de' ? 'Professional wählen' : 'Start Professional',
      ctaHref: APP_LINKS.signUp,
    },
    {
      name: 'Advanced',
      tagline: locale === 'de' ? 'Für etablierte Abo-Unternehmen und Scale-ups' : 'For established subscription businesses and scaleups',
      price: PLAN_PRICES.advanced,
      subscribers: locale === 'de' ? 'Unbegrenzt viele aktive Abonnenten' : 'Unlimited active subscribers',
      features: [
        locale === 'de' ? 'Alles aus Professional' : 'Everything in Professional',
        locale === 'de' ? 'Alle Buchhaltungsanbindungen (sevdesk, Lexware Office, Xero, QuickBooks)' : 'All accounting syncs (sevDesk, Lexware, Xero, QBO)',
        locale === 'de' ? 'Voller Zugriff auf REST-API und Webhooks' : 'Full REST API & webhook access',
        locale === 'de' ? 'Persönliche Begleitung bei Einrichtung und Umstieg' : 'Dedicated onboarding & migration specialist',
        locale === 'de' ? 'SLA-Garantie und Enterprise-Support' : 'SLA guarantee & enterprise assistance',
        locale === 'de' ? 'Keine Umsatzbeteiligung' : '0% revenue cut',
      ],
      popular: false,
      ctaText: locale === 'de' ? 'Advanced wählen' : 'Start Advanced',
      ctaHref: APP_LINKS.signUp,
    },
  ];

  const comparisonCategories = [
    {
      category: locale === 'de' ? 'Abos und Tarife' : 'Subscriptions & Plans',
      rows: [
        { feature: 'Aktive Abonnenten', free: 'Bis 25', pro: 'Bis 500', adv: 'Ohne Limit' },
        { feature: 'Umsatzbeteiligung', free: '0 %', pro: '0 %', adv: '0 %' },
        { feature: 'Wiederkehrende Abrechnung', free: '✓', pro: '✓', adv: '✓' },
        { feature: 'Testphasen und Gutscheine', free: '✓', pro: '✓', adv: '✓' },
        { feature: 'Zubuchbare Add-ons', free: '✓', pro: '✓', adv: '✓' },
      ],
    },
    {
      category: locale === 'de' ? 'Zahlungsanbieter' : 'Payment Gateways',
      rows: [
        { feature: 'Stripe (Karten, Apple Pay)', free: '✓', pro: '✓', adv: '✓' },
        { feature: 'GoCardless (SEPA-Lastschrift)', free: '✓', pro: '✓', adv: '✓' },
        { feature: 'Mollie (iDEAL, Bancontact)', free: '✓', pro: '✓', adv: '✓' },
        { feature: 'PayPal', free: '✓', pro: '✓', adv: '✓' },
        { feature: 'Mehrere Zahlungsanbieter gleichzeitig', free: '✓', pro: '✓', adv: '✓' },
      ],
    },
    {
      category: locale === 'de' ? 'Checkout und Kundenportal' : 'Checkout & Retention',
      rows: [
        { feature: 'Checkout-Seite und Zahlungslinks', free: '✓', pro: '✓', adv: '✓' },
        { feature: 'Checkout unter eigener Domain', free: '—', pro: '✓', adv: '✓' },
        { feature: 'Smart Dunning mit neuem Einzug', free: '—', pro: '✓', adv: '✓' },
        { feature: 'Kundenportal My Portal', free: '—', pro: '✓', adv: '✓' },
      ],
    },
    {
      category: locale === 'de' ? 'Buchhaltung und Support' : 'Accounting & Support',
      rows: [
        { feature: 'Automatische USt.-Prüfung für die EU', free: '✓', pro: '✓', adv: '✓' },
        { feature: 'sevdesk und Lexware Office', free: '—', pro: 'Optional', adv: '✓' },
        { feature: 'QuickBooks und Xero', free: '—', pro: 'Optional', adv: '✓' },
        { feature: 'Support', free: 'Standard', pro: 'Bevorzugt', adv: 'Persönlich, mit SLA' },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 md:py-14 space-y-16">
      {/* Header */}
      <header className="vault-header text-center max-w-3xl mx-auto space-y-4">
        <div className="flex justify-center">
          <BreadcrumbNav items={page.breadcrumbs} />
        </div>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
          {page.h1}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-muted">
          {page.aeoSummary}
        </p>

        {/* Annual / Monthly Billing Switcher */}
        <div className="pt-6 flex items-center justify-center gap-3">
          <span className={`text-sm font-medium ${!annualBilling ? 'text-ink' : 'text-muted'}`}>
            {locale === 'de' ? 'Monatlich' : 'Monthly billing'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={annualBilling}
            aria-label={locale === 'de' ? 'Jährliche Abrechnung' : 'Annual billing'}
            onClick={() => setAnnualBilling((v) => !v)}
            style={{ borderRadius: '9999px' }}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
              annualBilling ? 'bg-ink' : 'bg-soft border-line'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                annualBilling ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`text-sm font-medium flex items-center gap-1.5 ${annualBilling ? 'text-ink' : 'text-muted'}`}>
            <span>{locale === 'de' ? 'Jährlich' : 'Annual billing'}</span>
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent font-ui">
              {locale === 'de' ? '20 % sparen' : 'Save 20%'}
            </span>
          </span>
        </div>
      </header>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((p) => {
          const yearly = annualBilling && p.price.yearly > 0;
          const amount = yearly ? p.price.yearlyPerMonth : p.price.monthly;
          return (
            <div
              key={p.name}
              className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between space-y-6 relative ${
                p.popular
                  ? 'border-2 border-accent bg-surface shadow-md ring-1 ring-accent/20'
                  : 'border-line bg-surface shadow-xs'
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-0.5 text-xs font-bold text-white font-ui">
                  {locale === 'de' ? 'Beliebtester Tarif' : 'Most popular'}
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-display font-bold text-ink">{p.name}</h2>
                  {/* Room for the longest tagline, so the three prices line up side by side. */}
                  <p className="mt-1 text-xs text-muted leading-snug md:min-h-[50px] lg:min-h-[33px]">{p.tagline}</p>
                </div>

                <div className="border-t border-line pt-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-extrabold text-ink tabular-nums">
                      {formatEUR(amount, locale)}
                    </span>
                    <span className="text-sm text-muted">
                      {locale === 'de' ? '/ Monat' : '/ month'}
                      {p.price.monthly > 0 && ` ${PRICE_TAX_NOTE[locale]}`}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-semibold text-accent font-ui">
                    {p.subscribers}, {locale === 'de' ? 'keine Umsatzbeteiligung' : 'no revenue share'}
                  </div>
                  {p.price.yearly > 0 && (
                    <div className="mt-1 text-[11px] text-subtle">
                      {yearly
                        ? locale === 'de'
                          ? `Jährlich abgerechnet (${formatEUR(p.price.yearly, locale)} im Jahr)`
                          : `Billed yearly (${formatEUR(p.price.yearly, locale)} a year)`
                        : locale === 'de'
                          ? `Oder ${formatEUR(p.price.yearlyPerMonth, locale)} im Monat bei jährlicher Abrechnung (20 % günstiger)`
                          : `Or ${formatEUR(p.price.yearlyPerMonth, locale)} a month billed yearly (20% less)`}
                    </div>
                  )}
                </div>

                <div className="border-t border-line pt-4 space-y-2.5">
                  <span className="text-xs font-semibold text-ink font-ui block">
                    {locale === 'de' ? 'Enthalten:' : 'Included:'}
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm text-ink">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-positive shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-line">
                <a
                  href={p.ctaHref}
                  className={`w-full justify-center py-2.5 text-sm font-semibold ${
                    p.popular ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  {p.ctaText}
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="rounded-xl border border-line bg-soft/60 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-positive shrink-0" />
          <span>
            {locale === 'de'
              ? 'Keine Einrichtungsgebühr. Fester Preis ohne Aufschlag pro Transaktion. Monatstarife sind jederzeit zum Ende des Abrechnungszeitraums kündbar.'
              : 'No setup fee. Flat price with no added charge per transaction. Monthly plans can be cancelled at any time, effective at the end of the billing period.'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => navigate(localHref('/book-a-demo'))}
          className="text-accent font-semibold hover:underline cursor-pointer whitespace-nowrap"
        >
          {locale === 'de' ? 'Fragen zu den Tarifen? Demo buchen' : 'Questions about pricing? Book a demo'}
        </button>
      </div>

      {/* Savings Calculator Section */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink">
            {locale === 'de' ? 'Berechnen Sie Ihre Ersparnis' : 'See how much you save with MYFUNDBOX'}
          </h2>
        </div>
        <SubscriptionSavingsCalculator />
      </section>

      {/* Detailed Feature Comparison Table */}
      <section className="space-y-6">
        <div className="border-b border-line pb-4">
          <h2 className="text-2xl font-display font-bold text-ink">
            {locale === 'de' ? 'Alle Funktionen im Vergleich' : 'Detailed Feature Comparison'}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {locale === 'de'
              ? 'Was in welchem Tarif enthalten ist.'
              : 'Comprehensive breakdown across all MYFUNDBOX tiers.'}
          </p>
        </div>

        {/* On phones the cells tighten so all three plans fit without sideways scrolling. */}
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full text-left text-sm border-collapse max-sm:table-fixed max-sm:[&_td]:px-1.5 max-sm:[&_th]:px-1.5 max-sm:[&_th]:text-[11px] max-sm:[&_td]:text-[11px] max-sm:[&_td]:break-words">
            <thead>
              <tr className="border-b border-line bg-soft">
                <th className="py-3 px-4 font-semibold text-ink w-[34%] sm:w-1/2">{locale === 'de' ? 'Funktion' : 'Feature'}</th>
                <th className="py-3 px-4 font-semibold text-ink text-center">Free</th>
                <th className="py-3 px-4 font-semibold text-ink text-center bg-accent-soft/40">Professional</th>
                <th className="py-3 px-4 font-semibold text-ink text-center">Advanced</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-xs sm:text-sm">
              {comparisonCategories.map((cat) => (
                <React.Fragment key={cat.category}>
                  <tr className="bg-soft/70">
                    <td colSpan={4} className="py-2.5 px-4 font-bold text-ink text-xs font-ui">
                      {cat.category}
                    </td>
                  </tr>
                  {cat.rows.map((row) => (
                    <tr key={row.feature} className="hover:bg-soft/30 transition-colors">
                      <td className="py-3 px-4 text-ink font-medium">{l(row.feature)}</td>
                      <td className="py-3 px-4 text-center text-muted">{l(row.free)}</td>
                      <td className="py-3 px-4 text-center font-semibold text-ink bg-accent-soft/20">{l(row.pro)}</td>
                      <td className="py-3 px-4 text-center text-muted">{l(row.adv)}</td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing FAQs */}
      {page.faqs && page.faqs.length > 0 && (
        <section className="max-w-4xl mx-auto">
          {locale === 'de' ? (
            <FAQSection heading="Häufige Fragen" intro="Zu Kosten, Tarifwechsel und Kündigung." faqs={page.faqs} />
          ) : (
            <FAQSection faqs={page.faqs} />
          )}
        </section>
      )}

      {/* Bottom CTA */}
      <section className="rounded-3xl border border-line bg-surface p-8 sm:p-12 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink">
          {locale === 'de' ? 'Kostenlos starten, später wechseln' : 'Get started today with zero risk'}
        </h2>
        <p className="text-sm sm:text-base text-muted max-w-xl mx-auto">
          {locale === 'de'
            ? 'Bis 25 Abonnenten bleibt MYFUNDBOX kostenlos. Einen bezahlten Tarif brauchen Sie erst, wenn Ihr Geschäft wächst.'
            : 'MYFUNDBOX is free forever up to 25 subscribers. Upgrade only when your subscription volume expands.'}
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <a href={APP_LINKS.signUp} className="btn-primary px-6 py-2.5 text-sm">
            {locale === 'de' ? 'Kostenlos starten' : 'Start for free'}
          </a>
          <button
            type="button"
            onClick={() => navigate(localHref('/book-a-demo'))}
            className="btn-secondary px-6 py-2.5 text-sm cursor-pointer"
          >
            {locale === 'de' ? 'Demo buchen' : 'Schedule a walkthrough'}
          </button>
        </div>
      </section>
    </div>
  );
}

