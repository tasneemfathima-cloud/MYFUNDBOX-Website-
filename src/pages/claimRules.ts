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
  // XRechnung, ZUGFeRD / Factur-X, EU VAT handling, usage metering, base fee + overage and
  // tiered / volume pricing were confirmed by the MYFUNDBOX team on 2026-12-03 and may be named.
  /prepaid credits?|credit packs?|Guthaben-?Pakete?/i, // not supported (team, 2026-12-03)
  /docs\.myfundbox\.com/i, // empty placeholder; API docs are shared on request
  /AI[- ]driven/i,
  /KI-gestützt/i,
  /payment intelligence/i,
  /API[- ]first/i,
  /\bIoT\b/i,
  /machine monitoring/i,
  /\bofficial partners?\b/i, // the disclaimer "not official partnerships" is allowed
  /\b(Google|Microsoft|Azure)[- ]partner\b|\bpartner (of|with) (Google|Microsoft)\b/i,
  // Adyen, Razorpay, Payrexx, 2Checkout, Micropayment and Stripe Invoicing were confirmed live on 2026-12-22.
  /\bInstamojo\b/i, // removed at the team's request (2026-12-22)
  /\b\d+\+?\s*(countries|currencies|Länder|Währungen)\b/i,
  /\b(customers|members|users|Kunden) (trust|use|nutzen|vertrauen)\b/i,
  /\bG2\b/,
  /\b(AES|SSO|SAML)\b/, // live-site claims without evidence
];
