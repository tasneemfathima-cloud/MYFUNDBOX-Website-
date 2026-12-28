import React from 'react';
import { CalendarCheck, ExternalLink, Mail } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Demo booking (2026-12-22): replaces the demo request form, whose submissions were only kept in
 * server memory. Visitors pick a time on the team's Microsoft Bookings page, which sends the
 * confirmation emails and calendar invites.
 */
export function DemoBookingCard() {
  const { locale } = useRouter();
  const de = locale === 'de';

  const steps = de
    ? ['Wählen Sie einen freien Termin in unserem Kalender.', 'Geben Sie Ihren Namen, Ihre E-Mail-Adresse und Ihre Themen ein.', 'Sie erhalten sofort eine Bestätigung per E-Mail.']
    : ['Pick a free slot in our calendar.', 'Add your name, email and what you would like to see.', 'You get a confirmation email straight away.'];

  return (
    <section className="rounded-2xl border border-line bg-surface p-6 sm:p-8 md:p-10 shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
        <CalendarCheck className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-2xl font-display font-bold text-ink">
        {de ? 'Wählen Sie einen Termin für Ihre Demo' : 'Pick a time for your demo'}
      </h2>
      <p className="mt-2 text-muted">
        {de
          ? 'Buchen Sie Ihre Demo direkt in unserem Kalender. Sie müssen nicht auf einen Rückruf warten.'
          : 'Book your product demo straight into our calendar. No form, no waiting for a call back.'}
      </p>

      <ol className="mt-6 space-y-3">
        {steps.map((s, i) => (
          <li key={s} className="flex items-start gap-3 text-sm text-ink">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft font-ui text-xs font-bold text-ink">
              {i + 1}
            </span>
            <span className="pt-0.5">{s}</span>
          </li>
        ))}
      </ol>

      <a
        href={SITE_CONFIG.demoBookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary mt-8 inline-flex items-center gap-2 px-6 py-3 text-base font-semibold"
      >
        {de ? 'Termin auswählen' : 'Choose a time'}
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
      <p className="mt-3 text-xs text-subtle">
        {de ? 'Öffnet Microsoft Bookings in einem neuen Tab.' : 'Opens Microsoft Bookings in a new tab.'}
      </p>

      <p className="mt-6 flex items-center gap-2 border-t border-line pt-5 text-sm text-muted">
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          {de ? 'Kein passender Termin? Schreiben Sie an ' : 'No time that suits you? Email '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-semibold text-accent hover:underline">
            {SITE_CONFIG.contactEmail}
          </a>
        </span>
      </p>
    </section>
  );
}
