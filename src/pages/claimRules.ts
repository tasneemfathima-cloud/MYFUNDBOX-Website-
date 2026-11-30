import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../App';

/*
 * Shared helpers for the rendered-page truth tests (homePage.test.ts, strategicPages.test.ts).
 * Not imported by the app.
 */

export const render = (path: string) => renderToString(React.createElement(App, { initialPath: path }));

/** Text only (tags stripped), for claim checks. */
export const textOf = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&');

/**
 * Claims that need evidence before they can be published (docs/PHASE-3A-outstanding-evidence.md).
 * Updated 2026-11-27 (addendum): DATEV and Quote-to-Cash may now be named, but no DATEV format,
 * method or data scope, no certification, no metering and no formal partnership may be stated.
 */
export const BANNED_CLAIMS: RegExp[] = [
  /\[(ADD|CONFIRM)\b/i, // internal notes
  /PCI[ -]?DSS/i,
  /ISO[ -]?27001/i,
  /SOC ?2/i,
  /\bcertified\b|\bzertifiziert\b/i,
  /DATEV[- ](export|format|API|Schnittstelle|sync|CSV|ASCII|Unternehmen online|Rechnungsdatenservice|Marktplatz|partner)/i,
  /\b(CSV|XML|ASCII|EXTF)\b/,
  /XRechnung/i,
  /ZUGFeRD/i,
  // "Usage-based billing" may be named (confirmed by the MYFUNDBOX administrator, 2026-11-30).
  // Metering / rating mechanics still need product documentation before they are described.
  /\bmetering\b|\bmetered\b/i,
  /AI[- ]driven/i,
  /KI-gestützt/i,
  /payment intelligence/i,
  /API[- ]first/i,
  /\bIoT\b/i,
  /machine monitoring/i,
  /\bofficial partners?\b/i, // the disclaimer "not official partnerships" is allowed
  /\b(Google|Microsoft|Azure)[- ]partner\b|\bpartner (of|with) (Google|Microsoft)\b/i,
  /\b(Adyen|Razorpay|Payrexx|2Checkout|Micropayment|Stripe Invoicing)\b/, // status unconfirmed
  /\b\d+\+?\s*(countries|currencies|Länder|Währungen)\b/i,
  /\b(customers|members|users|Kunden) (trust|use|nutzen|vertrauen)\b/i,
  /\bG2\b/,
  /\b(AES|SSO|SAML)\b/, // live-site claims without evidence
];
