import React from 'react';
import { ShieldCheck, CheckCircle2, Clock, Users, ArrowRight } from 'lucide-react';
import type { PageMetadataEntry } from '../data/pagesRegistry';
import { useRouter } from '../context/RouterContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { BreadcrumbNav, AuthorMetaLine } from '../components/ReusableBlocks';
import { DemoBookingCard } from '../components/DemoBookingCard';
import { HOSTING } from '../data/hosting';

export function BookDemoPage({ page }: { page: PageMetadataEntry }) {
  const { locale } = useRouter();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 md:py-14 space-y-12">
      <header className="vault-header max-w-4xl space-y-3">
        <BreadcrumbNav items={page.breadcrumbs} />
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink leading-tight">
          {page.h1}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-muted max-w-3xl">
          {page.aeoSummary}
        </p>
        <div className="pt-2">
          <AuthorMetaLine authorId={page.authorId} lastUpdated={page.lastUpdated} />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <DemoBookingCard />
        </div>

        {/* Aside Column: What happens during walkthrough */}
        <aside className="lg:col-span-5 rounded-2xl border border-line bg-surface p-6 sm:p-8 space-y-6 shadow-xs">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent font-ui mb-2">
              <Clock className="h-4 w-4" />
              <span>{locale === 'de' ? '30 Minuten mit Bildschirmfreigabe' : '30-minute screen share'}</span>
            </div>
            <h2 className="text-xl font-display font-bold text-ink">
              {locale === 'de' ? 'Das zeigen wir Ihnen in der Demo' : 'What to expect during your walkthrough'}
            </h2>
          </div>

          <ol className="space-y-4 text-xs sm:text-sm text-muted">
            <li className="flex items-start gap-3">
              <span className="font-ui tabular-nums font-bold text-accent shrink-0 mt-0.5">01.</span>
              <div>
                <strong className="text-ink block">
                  {locale === 'de' ? 'Ihre Zahlungsanbieter' : 'Review your payment gateway setup'}
                </strong>
                <span>
                  {locale === 'de'
                    ? 'Wir sehen uns an, wie Sie Ihre bestehenden Konten bei Stripe, GoCardless, Mollie oder PayPal direkt verbinden.'
                    : 'We review how to connect your existing merchant accounts across Stripe, GoCardless, Mollie, or PayPal directly.'}
                </span>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="font-ui tabular-nums font-bold text-accent shrink-0 mt-0.5">02.</span>
              <div>
                <strong className="text-ink block">
                  {locale === 'de' ? 'Tarife und Checkout' : 'Plan configuration & hosted checkout'}
                </strong>
                <span>
                  {locale === 'de'
                    ? 'Wir legen gemeinsam Ihre Tarife, Testphasen und Gutscheine an und zeigen den Checkout in Ihrem Design und unter Ihrer Domain.'
                    : 'Live modeling of your subscription plans, free trials, coupons, and white-labeled checkout under your domain.'}
                </span>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="font-ui tabular-nums font-bold text-accent shrink-0 mt-0.5">03.</span>
              <div>
                <strong className="text-ink block">
                  {locale === 'de' ? 'Weniger Zahlungsausfälle mit Smart Dunning' : 'Smart Dunning & card retry strategy'}
                </strong>
                <span>
                  {locale === 'de'
                    ? 'Schlägt eine Kartenzahlung fehl, startet ein neuer Versuch. Ihre Kunden können ihre Zahlungsdaten selbst aktualisieren. So enden weniger Abos ungewollt.'
                    : 'Demonstration of intelligent card retry rules and customer self-cure workflows to prevent involuntary churn.'}
                </span>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="font-ui tabular-nums font-bold text-accent shrink-0 mt-0.5">04.</span>
              <div>
                <strong className="text-ink block">
                  {locale === 'de' ? 'Umsatzsteuer in der EU und Buchhaltung' : 'EU VAT & accounting sync'}
                </strong>
                <span>
                  {locale === 'de'
                    ? 'MYFUNDBOX prüft die USt-IdNr. Ihrer Kunden und übergibt Rechnungen automatisch an sevdesk, Lexware Office, QuickBooks oder Xero.'
                    : 'Real-time European VAT ID validation and automated invoice syncing with sevDesk, Lexware, QuickBooks, and Xero.'}
                </span>
              </div>
            </li>
          </ol>

          <div className="border-t border-line pt-4 space-y-2 text-xs text-subtle">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-positive shrink-0" />
              <span>{locale === 'de' ? HOSTING.short.de : HOSTING.short.en}</span>
            </div>
            <div>{locale === 'de' ? 'Auftragsverarbeitungsvertrag (AVV) verfügbar' : 'Data processing agreement available'}</div>
            <div>{locale === 'de' ? 'Keine Umsatzbeteiligung in allen Tarifen' : 'No revenue share on any plan'}</div>
          </div>
        </aside>
      </div>
    </div>
  );
}

