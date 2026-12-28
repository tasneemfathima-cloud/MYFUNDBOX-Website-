import React from 'react';
import { Mail, MapPin, MessageSquare } from 'lucide-react';
import type { PageMetadataEntry } from '../data/pagesRegistry';
import { useRouter } from '../context/RouterContext';
import { useLocalHref } from '../utils/navLinks';
import { APP_LINKS, SITE_CONFIG } from '../data/siteConfig';
import { BreadcrumbNav, AuthorMetaLine, FAQSection, AppLink } from '../components/ReusableBlocks';
import { HOSTING } from '../data/hosting';

function EmailLink() {
  return (
    <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="block break-all text-sm font-semibold text-ink underline underline-offset-2 hover:text-accent">
      {SITE_CONFIG.contactEmail}
    </a>
  );
}

export function ContactPage({ page }: { page: PageMetadataEntry }) {
  const { locale } = useRouter();
  const localHref = useLocalHref();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 md:py-14 space-y-16">
      {/* Header */}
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

      {/* Contact Channels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6 space-y-3">
          <div className="h-10 w-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center">
            <Mail className="h-5 w-5" />
          </div>
          <h2 className="text-base font-display font-bold text-ink">
            {locale === 'de' ? 'Vertrieb & Beratung' : 'Sales & Pricing'}
          </h2>
          <p className="text-xs text-muted leading-relaxed">
            {locale === 'de'
              ? 'Fragen zu Plänen, Multi-Gateway-Unterstützung oder Migration von anderen Abrechnungssystemen.'
              : 'Questions about subscriber tiers, multi-gateway orchestration, or migrating from other platforms.'}
          </p>
          <EmailLink />
          <div className="pt-2">
            <AppLink href={localHref('/book-a-demo')} className="text-xs font-semibold text-accent hover:underline">
              {locale === 'de' ? 'Live-Demo buchen →' : 'Schedule a walkthrough →'}
            </AppLink>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 space-y-3">
          <div className="h-10 w-10 rounded-xl bg-soft text-ink flex items-center justify-center">
            <MessageSquare className="h-5 w-5" />
          </div>
          <h2 className="text-base font-display font-bold text-ink">
            {locale === 'de' ? 'Technischer Support & API' : 'Support & Documentation'}
          </h2>
          <p className="text-xs text-muted leading-relaxed">
            {locale === 'de'
              ? 'Hilfe zu Webhooks, API-Integrationen oder Kontoeinstellungen. Dokumentation online verfügbar.'
              : 'Assistance with webhooks, REST API endpoints, or subscriber account setup.'}
          </p>
          <EmailLink />
          <div className="pt-2">
            <a
              href={APP_LINKS.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-accent hover:underline"
            >
              {locale === 'de' ? 'API-Dokumentation öffnen →' : 'Browse API Docs →'}
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 space-y-3">
          <div className="h-10 w-10 rounded-xl bg-soft text-ink flex items-center justify-center">
            <MapPin className="h-5 w-5" />
          </div>
          <h2 className="text-base font-display font-bold text-ink">
            {locale === 'de' ? 'Standort & Datenschutz' : 'Location & GDPR'}
          </h2>
          <p className="text-xs text-muted leading-relaxed">
            {locale === 'de'
              ? `Entwickelt in Deutschland. ${HOSTING.sentence.de} Volle DSGVO-Konformität.`
              : `Engineered in Germany. ${HOSTING.sentence.en} European data sovereignty.`}
          </p>
          <div className="pt-2">
            <AppLink href={localHref('/privacy-policy')} className="text-xs font-semibold text-subtle hover:text-ink hover:underline">
              {locale === 'de' ? 'Datenschutzerklärung ansehen →' : 'View Privacy Policy →'}
            </AppLink>
          </div>
        </div>
      </div>

      {/* Contact FAQs */}
      {page.faqs && page.faqs.length > 0 && (
        <section className="max-w-4xl">
          <FAQSection faqs={page.faqs} />
        </section>
      )}
    </div>
  );
}

