---
name: german-copy
description: Write, translate or review German copy for the MYFUNDBOX website (pages under /de, German UI strings, titles, meta descriptions, FAQs, emails). Use whenever German text is added or changed, or when an English page needs a German version.
---

# German copy for MYFUNDBOX

Write German that a finance or operations lead in a German company would find normal. Start from what the sentence has to say, not from the English wording. If the German reads like a translation, rewrite it.

## Voice

- Address readers as **Sie / Ihr**, always capitalised. Never du.
- Short sentences, active verbs, one idea each. State what the product does; leave out praise such as "revolutionär", "nahtlos", "leistungsstark".
- Prefer verbs to noun chains: "Schlägt eine Zahlung fehl, startet MYFUNDBOX einen neuen Versuch", not "Wiederherstellung fehlgeschlagener Zahlungen".
- Buttons are infinitives: "Demo buchen", "Chat öffnen", "Kostenlos starten". The same action keeps the same label everywhere.
- Headings use normal German capitalisation, not English title case.

## Terms

| English | Use | Avoid |
|---|---|---|
| plan | Tarif | Plan |
| subscription | Abo (running text), Abonnement (formal, legal) | Subskription |
| subscriber | Abonnent | Subscriber |
| seat | Nutzer | Sitz, Seat |
| recurring billing | wiederkehrende Abrechnung | Recurring Billing |
| usage-based | nach Nutzung, nutzungsbasiert | usage-based |
| overage | Mehrverbrauch | Overage |
| payment gateway | Zahlungsanbieter | Gateway |
| payment method | Zahlungsart | Zahlungsmethode |
| failed-payment recovery | neuer Einzug, neuer Versuch, weniger Zahlungsausfälle | Zahlungswiederherstellung |
| pay link | Zahlungslink | Pay Link |
| accounting tool | Buchhaltungssoftware | Buchhaltungstool |
| revenue reporting | Umsatzberichte | Umsatz-Reporting |
| e-invoice | E-Rechnung | elektronische Invoice |
| VAT, VAT ID | USt., USt-IdNr. | MwSt.-Nummer |
| DPA | Auftragsverarbeitungsvertrag (AVV) | DPA |
| imprint | Impressum | Imprint |
| business day | Arbeitstag | Werktag (includes Saturday) |

Product names stay as they are: MYFUNDBOX, My Portal, Smart Dunning. Join compounds with a hyphen when one part is a name or abbreviation: Stripe-Konto, API-Aufruf, SaaS-Unternehmen.

## Numbers, dates, punctuation

- 1.246,50 € with the symbol after the number; "89 € im Monat"; 2 Mio.; 25 %.
- 28. Dezember 2026; in tables 28. Dez.
- Quotation marks „so“. Put a space before the ellipsis: "Chat wird geladen …".
- Avoid dashes as sentence breaks. Use a colon, a comma or a new sentence.

## Claims

German copy may not claim more than the English page. The enforced list is `BANNED_CLAIMS` in `src/pages/claimRules.ts`; read it and the header of `src/data/homeRedesignContent.ts` first.

- Hosting: use `HOSTING` from `src/data/hosting.ts` word for word.
- DATEV is only "demnächst". Name no format, interface or partnership.
- No "DSGVO-konform", "zertifiziert", "GoBD-konform", ISO or SOC claims.
- No "in 30 Minuten live" and no customer, country or currency counts.
- Label sample prices and customers as examples ("Beispielpreise", "fiktiver Kunde").
- API documentation is "auf Anfrage". Do not link docs.myfundbox.com.
- Legal texts (AGB, Datenschutz, AVV) need a lawyer. Do not draft them as final.

## Adding a German page

1. Add an entry with `path: '/de/<same slug>'` and `locale: 'de'` in the page registry. Keep the English slug. Links, hreflang and sitemap follow from the registry.
2. Title 30 to 60 characters, description about 120 to 160, both written for German searches.
3. Translate everything on the page: breadcrumbs, FAQ heading and intro, button states, error messages, `aria-label` and alt text.
4. Check where links lead. Without a German page, `localHref()` sends visitors to the English one.
5. German runs longer than English, so check buttons and narrow columns at 390 px and 1440 px.
6. Run `npm run lint` and `npm test`.

## Before handing over

Read the text aloud once. Then check: Sie-form throughout, terms from the table, German number format, no claim beyond the English page, no English left over. Say plainly that a native speaker should still approve it.
