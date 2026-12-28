import React from 'react';
import type { PageMetadataEntry } from '../data/pagesRegistry';
import { useRouter } from '../context/RouterContext';
import { useLocalHref } from '../utils/navLinks';
import { openChat, useChatState } from '../utils/chat';
import { SITE_CONFIG } from '../data/siteConfig';
import { AppLink, FAQSection, PageHero } from '../components/ReusableBlocks';

/*
 * Contact page (rebuilt 2026-12-28): three ways to reach the team, then the company address.
 * Deliberately no contact form: it would collect personal data that email and chat already cover.
 * The intro sentence is the page's aeoSummary in pagesRegistry.ts.
 */

const COPY = {
  en: {
    optionsLabel: 'Ways to contact us',
    demo: { title: 'Book a demo', body: 'For sales questions. Pick a time and see MYFUNDBOX with your own pricing model.', action: 'Book a demo' },
    email: { title: 'Email us', body: 'For support, billing, partnerships and anything that needs an attachment.' },
    chat: { title: 'Chat with us', body: 'For quick questions. The chat opens on this page and is provided by AnyChat.', action: 'Open chat', loading: 'Loading chat…' },
    addressLabel: 'Company address',
    country: 'Germany',
    imprint: 'Imprint',
    faqHeading: 'Frequently asked questions',
    faqIntro: 'Reply times and documentation.',
  },
  de: {
    optionsLabel: 'So erreichen Sie uns',
    demo: { title: 'Demo buchen', body: 'Für Fragen vor dem Kauf. Wählen Sie einen Termin und sehen Sie MYFUNDBOX mit Ihrem eigenen Preismodell.', action: 'Demo buchen' },
    email: { title: 'E-Mail schreiben', body: 'Für Support, Rechnungsfragen, Partnerschaften und alles, wozu Sie einen Anhang mitschicken möchten.' },
    chat: { title: 'Chat starten', body: 'Für kurze Fragen. Der Chat öffnet sich auf dieser Seite und wird von AnyChat bereitgestellt.', action: 'Chat öffnen', loading: 'Chat wird geladen …' },
    addressLabel: 'Firmenanschrift',
    country: 'Deutschland',
    imprint: 'Impressum',
    faqHeading: 'Häufige Fragen',
    faqIntro: 'Zu Antwortzeiten und Dokumentation.',
  },
} as const;

function ContactOption({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-1 items-center gap-x-10 gap-y-4 border-t border-ink py-8 md:grid-cols-[minmax(0,1fr)_17rem] md:py-10">
      <div>
        <h2 className="m-0 font-display text-[1.625rem] font-bold leading-tight tracking-[-0.02em] text-ink md:text-[2rem]">{title}</h2>
        <p className="mb-0 mt-2 max-w-[52ch] text-[17px] leading-relaxed text-muted">{body}</p>
      </div>
      <div className="grid font-ui">{children}</div>
    </li>
  );
}

export function ContactPage({ page }: { page: PageMetadataEntry }) {
  const { locale } = useRouter();
  const localHref = useLocalHref();
  const chatState = useChatState();
  const copy = COPY[locale] ?? COPY.en;
  const { streetAddress, postalCode, addressLocality } = SITE_CONFIG.headquartersAddress;
  const button = 'px-5 py-3 text-[15px]';

  return (
    <>
      <PageHero breadcrumbs={page.breadcrumbs} title={page.h1} summary={page.aeoSummary} />

      <div className="container-x py-14 md:py-20">
        <ul aria-label={copy.optionsLabel} className="m-0 list-none border-b border-ink p-0">
          <ContactOption title={copy.demo.title} body={copy.demo.body}>
            <AppLink href={localHref('/book-a-demo')} className={`btn-primary ${button}`}>
              {copy.demo.action}
            </AppLink>
          </ContactOption>
          <ContactOption title={copy.email.title} body={copy.email.body}>
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className={`btn-secondary ${button}`}>
              {SITE_CONFIG.contactEmail}
            </a>
          </ContactOption>
          <ContactOption title={copy.chat.title} body={copy.chat.body}>
            <button
              type="button"
              onClick={() => void openChat()}
              aria-busy={chatState === 'loading'}
              className={`btn-secondary cursor-pointer ${button}`}
            >
              {chatState === 'loading' ? copy.chat.loading : copy.chat.action}
            </button>
          </ContactOption>
        </ul>

        <address aria-label={copy.addressLabel} className="mt-8 text-[15px] not-italic leading-relaxed text-muted">
          {SITE_CONFIG.legalEntityName}, {streetAddress}, {postalCode} {addressLocality}, {copy.country}.{' '}
          <AppLink href={localHref('/imprint')} className="font-semibold text-accent underline underline-offset-[3px]">
            {copy.imprint}
          </AppLink>
        </address>

        <div className="mt-14 md:mt-20">
          <FAQSection heading={copy.faqHeading} intro={copy.faqIntro} faqs={page.faqs} />
        </div>
      </div>
    </>
  );
}
