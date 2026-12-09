# Phase 3A: Outstanding Evidence & Open Issues (internal)

Last updated: 2026-11-27 · Scope: shared foundation, navigation, footer, homepage, plus the addendum (§8)

This file is internal. None of it is published on the website. Everything listed under §1 has been
**kept out of public copy, structured data and llms.txt** until evidence is provided.

## 1. Claims withheld pending evidence

| Item | Status given in the brief | What is needed to publish |
|---|---|---|
| Usage-based metering & rating | Admin-confirmed, not documented. **2026-11-30:** "usage-based billing" is now named on the homepage (Section 4, approved copy); the claim test allows the phrase, still bans "metering/metered" | Product documentation of metering and rating (units, aggregation, pricing rules) before any technical detail is published |
| DATEV | Admin-confirmed, evidence pending | Link to the live integration or export documentation; scope (export file vs. API) |
| XRechnung / ZUGFeRD | Admin-confirmed, evidence pending | Documentation or sample invoices showing the e-invoice formats produced |
| Comprehensive API / developer platform | Not documented | `docs.myfundbox.com` returns an empty page (checked 2026-11-25). Published API reference first; no endpoints are named on the site |
| AI-driven payment intelligence | Future / unverified | Not presented as live anywhere. The AI audience section covers subscription monetisation only |
| End-to-end Quote-to-Cash | Not verified | "How it works" shows Configure → Connect Payments → Manage Billing → Track Revenue only |
| Certifications (PCI DSS, ISO 27001, SOC 2, …) | None verified | Certificates or attestation letters. The trust section lists only team-confirmed security capabilities |
| Country / currency counts | Live site inconsistent (135+ vs 100+) | A single documented figure from the product team |
| Payment "orchestration" | Wording only | The site uses it to mean "several connected gateways managed in one place". Confirm before claiming routing, failover or smart retries across gateways |
| Specific reporting metrics (MRR, ARR, churn, LTV) | Live site says only "real-time insights" | Confirm which metrics the reporting module shows. The hero mock-up now avoids ARR and growth percentages |
| Instalment plans | Not found on the live site. **2026-11-30:** named again on the homepage ("instalment … billing models", Section 4 approved copy) | Confirm in the app that instalment billing exists before launch |

## 2. Integrations

- The live site (myfundbox.com/sitemap.xml, read 2026-11-25) has the `/integrations` index plus **34** `/integrations/<slug>` pages, each with a `/de/` twin. The brief mentions 37, but only 34 detail pages are in the live sitemap (36 including the EN and DE index pages). **Please confirm the expected count.**
- This repo has **no** `/integrations/*` routes. Nav, footer and homepage link to the existing live pages (absolute `https://myfundbox.com/integrations/...`). Inventory: `src/data/liveSite.ts`. Guard tests: `src/data/liveSite.test.ts`.
- Named publicly: only the team-confirmed integrations that also have a live page: Stripe, GoCardless, Mollie, PayPal, Checkout.com, QuickBooks, Xero, sevdesk, Lexware Office, Avalara, Zapier. None is labelled an official partner.
- Not named (status unknown; the live directory has a "Coming Soon" tab without per-card status): 2Checkout, Adyen, Brevo, BuchhaltungsButler, DocuSign, Fastbill, FreshBooks, HubSpot, Mailchimp, Micropayment, Microsoft 365, orgaMAX, Papierkram, Payrexx, Pipedrive, Razorpay, Sage Active, Salesforce, Stripe Invoicing, Telegram, WhatsApp, WISO Buhl, Zoho Books. **Need: live / beta / coming-soon status for each.**
- Instamojo (team-confirmed) has no live integration page, so it isn't in the integrations wall; it still appears in Global Payments.
- **Decision needed:** `src/data/redirects.ts` still maps `/integrations` → `/integrations/payments` (from the Phase 1 plan). It is dormant, because the target page doesn't exist, and was left untouched as instructed ("keep existing redirects"). If `/integrations/payments` is ever built, the live `/integrations` index URL would start 301-ing. Remove the mapping if the index URL must be kept.
- **Cutover requirement:** if this site replaces myfundbox.com, every URL in `LIVE_INTEGRATION_PATHS` must keep resolving (rebuild at the same path or keep the live pages).

## 3. Lead capture (demo form): unchanged, still a limitation

- `POST /api/demo-request` (server.ts) validates the form and keeps submissions **in memory only**. They are lost on restart and are not emailed or forwarded. On the static GitHub Pages build there is no `/api` at all unless `VITE_DEMO_ENDPOINT` is set at build time.
- Not changed in Phase 3A, as instructed. The homepage makes no claim that demo requests are stored or delivered; it only links to `/book-a-demo`.
- **Needed:** a decision on the destination (email, CRM or database) before launch.

## 4. Company facts & legal placeholders

- `siteConfig.ts` still holds `[ADD: …]` for the legal entity, address, founding year and contact emails, and `[ADD: …]` author names.
- Phase 3A change: structured data **omits** placeholder fields (legalName, foundingDate, address) and no longer emits `Person` author nodes with placeholder names. Articles are attributed to the Organization. Covered by a test.
- Legal pages (`/imprint`, `/privacy-policy`, `/terms-of-service`, `/cookies`, `/dpa`) still contain placeholders. Not edited; nothing was invented. **Needed:** verified company details for the Imprint and policies before launch.
- robots.txt: the `[CONFIRM crawler policy]` marker is removed from the public file. The policy itself (all AI crawlers allowed) still needs sign-off.

## 5. Pages linked from the new nav/footer that still carry legacy copy

These are existing routes, kept as they are (rebuilding them is out of scope for 3A). Their content still reflects the retired revenue-recognition positioning in places:
`/solutions/saas`, `/solutions/digital-services`, `/solutions/memberships`, `/blog` (index page; the real blog is myfundbox.com/blog-myfundbox), `/resources`, `/help`, `/about`. `/product`, `/subscription-management`, `/recurring-billing` and `/pricing` were rebuilt for billing in M2. Rebuild the rest in the next phase.

## 6. Removed links

- "Documentation" (`docs.myfundbox.com`) is removed from the Resources menu, and "Developer Resources" from the footer, because the docs site serves an empty placeholder page. `APP_LINKS.docs` is kept for when the docs are published. Inner pages (outside 3A scope) may still link to it.
- Homepage "REST API" integration tile removed for the same reason.

## 8. Addendum (2026-11-27): Quote-to-Cash, cloud, gateways, compliance, DATEV

Live-site evidence audited on 2026-11-27: the myfundbox.com homepage, `/integrations`, seven provider pages and `/security-compliance`. The Azure Marketplace search returned HTTP 403. Copy is in `src/data/strategicContent.ts` and `src/data/strategicPages.ts`; guard tests are in `src/pages/strategicPages.test.ts` and `src/pages/claimRules.ts`.

### 8.1 What was published, and on what basis

| Item | Published as | Basis | Still needed |
|---|---|---|---|
| Quote-to-Cash | 8 steps, each labelled with where it happens. Quote and Contract: "your existing tools". Payment: "MYFUNDBOX + your provider". Accounting: "via integration". The other four: "In MYFUNDBOX" | Team-confirmed features (PROJECT_PROGRESS §3) | Confirm whether MYFUNDBOX has any quote or contract functionality. If it does, switch those stages to `native` |
| Billing & usage rating | Recurring, one-time and quantity-based charges. "If you price on measured consumption, talk to our team" | Quantity-based is confirmed; metering is not | Metering/rating documentation before saying more |
| Google Cloud | Cloud hosting, data stored in Frankfurt, EU | Team-confirmed. The live site shows the Google Cloud logo + "Data stored in Frankfurt, EU" on every page | Written confirmation that Google Cloud is the hosting provider (the live site places the logo beside the text but doesn't say "hosted on") |
| Microsoft Azure | "Available on Microsoft Azure Marketplace" (no link) | Team-confirmed; listing recorded on the live site 2026-11-19 | ⚠️ **Listing URL.** On 2026-11-27 the live site no longer mentions Azure and the marketplace returned 403. If the listing is gone, set `relationships: []` for Azure or remove it |
| Formal partnerships | None claimed. The cloud matrix shows "Not claimed" | No partner-programme evidence | Partner certificate/level per provider before claiming |
| Payment gateways | Stripe, GoCardless, Mollie, PayPal, Checkout.com, Instamojo | Team-confirmed + live pages (Instamojo has no live page, so no link) | — |
| DATEV | Named in accounting; dedicated `#datev` section: business value, a 3-step work split, "see it in a demo" | Admin-confirmed (brief) | **Export sample or demo.** Until then: no format, method (file/API/sync), data scope, DATEV Marketplace or partner status |
| Trust & compliance | 4 separate groups. Certifications: none listed ("published only with the document"). Practices: EU data storage (Frankfurt), legal pages. Security: 2FA, 3D Secure. Technical: payments processed by provider, Google Cloud hosting | Team-confirmed 2FA / 3D Secure; live-site data location | See 8.2 |

### 8.2 Withheld from the site (evidence needed)

| Claim on the live site (2026-11-27) | Where | Why withheld | Needed |
|---|---|---|---|
| "PCI-DSS Level 1 Compliant" | /security-compliance | No certificate, AOC or ROC provided. `/integrations` FAQ says only "PCI-DSS compliant", so the two pages are inconsistent | Attestation of Compliance (AOC) or confirmation that card data never touches MYFUNDBOX (then state SAQ scope) |
| ISO 27001, SOC 2 | Not claimed on the live site | — | Certificates/reports if they exist |
| "GDPR Compliance", "We are GDPR Compliant" | Homepage, /security-compliance | A legal conclusion, not a feature. The site states the practices instead | Legal sign-off on wording |
| Encryption in transit and at rest; "99.99% uptime" | /security-compliance | No technical documentation / SLA | Security documentation, SLA |
| SSO/SAML, audit logs, consent management, data portability | /security-compliance | Not team-confirmed | Product confirmation + plan availability |
| DPA content | /dpa page in this repo | The page still has `[ADD]` placeholders (pre-existing) | Final DPA text. The trust page links to it |

### 8.3 Payment providers: status still unknown (not published)

Live pages exist (URLs preserved, linked only through "All integrations"), but no availability status is shown and they aren't team-confirmed: **Adyen, Razorpay, Payrexx, 2Checkout, Micropayment** (setup-guide link is `#`), **Stripe Invoicing**. Inventory: `PENDING_PAYMENT_PROVIDERS` in `strategicContent.ts`. A test fails if any of them appears on the new pages. **Need: live / beta / coming soon for each.**

### 8.4 Other findings

- `SITE_CONFIG.euDataResidency` (pre-existing) still reads "[CONFIRM: Frankfurt … (AWS eu-central-1 / EU ISO-27001 region)]". **AWS contradicts the Google Cloud evidence.** It isn't used on the new pages; it is still used by legacy pages (About, contact aside). Fix when those are rebuilt.
- `/security` was rebuilt in place (it is the target of the live `/security-compliance` redirect). The legacy entry claimed AES-256, immutable audit logs and RBAC/SSO, and had `[ADD]` placeholders. It is removed. `/de/security` is new, so `/de/security-compliance` now redirects there.
- New hub URLs (`/integrations/payment-gateways`, `/integrations/accounting`, `/integrations/cloud`) don't collide with any live `/integrations/<slug>`. The dormant `/integrations` → `/integrations/payments` redirect is still unused (§2).
- llms.txt product facts were not changed (still no DATEV). Update them once DATEV evidence arrives.

## 9. Homepage Section 2: customer logos (2026-11-30)

Strip: `src/components/CustomerLogoMarquee.tsx`; data and selection rules:
`src/data/customerLogos.ts`; assets: `public/assets/customers/` (stored locally, no hotlinks).
Source of customer identities: `Subscription_Cusotmers.xls` (487 company names, personal contact
data, kept out of the repo).

The strip shows the 20 companies below ("Trusted by Businesses Worldwide", tiles, full colour).

| Evidence | Companies | What it means |
|---|---|---|
| Not shown yet | Webodew, SLK Media Agency, Ubuntusoft, Transform, 3proMEDIA, Law Office of Yoel Molina | Already shown as customers on the live myfundbox.com homepage **and** in the customer export with a sign-up from their own domain. The strongest evidence; can be added to the strip on request |
| Shown (20) | vermicon AG, Davis Index, Enlighten Designs, BeeTrip, Binfo GmbH, OVO, Cotswold Web, Approved Movers, verrocchio Institute, Kin Dental Studio, OBUS Group, EQTRADING, Visuer, ITK Information Services, Hashtag Company, Human Relief, Webco, Wasacon, Spisek, Templeton Dance Studio | In the customer export with a business-domain sign-up; export name matches the business; logo downloaded from that official website |

**Still needed before publishing:**
- **Customer permission to show the 20 logos.** Every row in the export has opt-in and
  terms consent set to `false`, and the export does not show whether each customer is still active.
- molawoffice.com (Law Office of Yoel Molina) refused connections on 2026-11-30, so the website
  could not be re-checked; the logo and the export entry match.

**Not used:** on the live site's customer strip, Zapier (an integration), Proton (a technology
provider; only an email domain in the export) and Pearl Lemon (not in the customer export).
The live site's alt texts are also wrong (e.g. the SLK Media Agency logo is labelled "ubuntusoft").
Excluded from the export: free-mail sign-ups (267), first-name-only entries, dead or
under-construction sites, AppSumo (marketplace) and E-ideas (its site's "logo" file is a client's logo).

## 7. Assets

- Hero and capability visuals are HTML mock-ups with clearly labelled sample data for a fictional business. Replace them with approved app screenshots when available.
- Official SVG wordmarks for partner logos are still wanted (PNG icons from the live site are used now).

## 10. Team confirmations (2026-12-03): AI billing, API, e-invoices, Salesforce, DATEV

Confirmed by the MYFUNDBOX team on 2026-12-03 and now published (new pages in `src/data/featurePages.ts`):

| Topic | Confirmed | Published as | Still not stated |
|---|---|---|---|
| Usage-based / hybrid billing | Usage metering; base fee with included usage and overage; tiered and volume pricing | `/solutions/ai-startups` (EN/DE), homepage AI tab and capabilities | **Prepaid credits / credit packs: NOT supported** (banned in `claimRules.ts`) |
| API | API and webhooks available; documentation on request | `/developers` (EN/DE): "documentation on request", no endpoints named | Public API reference, endpoint names, SDKs, sandbox. `docs.myfundbox.com` stays unlinked |
| E-invoices | XRechnung, ZUGFeRD / Factur-X, EU VAT handling (rates, reverse charge, VAT IDs on invoices) | `/e-invoicing` (EN/DE) | GoBD archiving, VIES VAT-ID validation, Peppol delivery |
| Salesforce | Live | `/integrations/crm` (EN/DE), nav, homepage. Scope and setup steps from myfundbox.com/integrations/salesforce | Field-level sync details, sync direction or frequency |
| DATEV | **Coming soon** (was presented as live) | Every DATEV mention now says "coming soon" / "demnächst"; the homepage track hands off to Lexware Office | Format, method, data scope, release date |

Also on 2026-12-03:
- Digital services removed as a segment: `/solutions/digital-services` deleted and 301'd to `/`, homepage Digital tab and nav item removed.
- `/product/integrations-api` (legacy page promising DATEV exports and a REST API) deleted and 301'd to `/developers`.
- The German e-invoicing timeline on `/e-invoicing` (receive from 1 Jan 2025; issue from 2027 above €800,000 prior-year turnover, from 2028 for all) is the statutory schedule, not a product claim. Have it checked with the tax adviser before launch.
- Legacy comparison and blog pages still carry the old revenue-recognition positioning; their explicit DATEV export claims were changed to "coming soon", but the pages need a full rewrite (see §5).
