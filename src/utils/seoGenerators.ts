import { ALL_PAGES, pageExists, pathForLocale, splitLocale, type PageMetadataEntry } from '../data/pagesRegistry';
import { SITE_CONFIG } from '../data/siteConfig';
import { COMPETITORS, COMPETITOR_DISCLAIMER } from '../data/competitorsData';
import { SUPPORTED_LOCALES } from './formatting';
import { HOSTING } from '../data/hosting';

/**
 * Factual product summary shared by llms.txt and llms-full.txt. Sourced from the live myfundbox.com
 * (2026-11-19), team confirmations (docs/PROJECT_PROGRESS.md §3) and the Phase 3A brief (2026-11-25).
 * Team-confirmed 2026-12-03: usage metering, hybrid pricing (base fee + overage, tiered, volume),
 * XRechnung/ZUGFeRD, EU VAT handling, API & webhooks (docs on request), Salesforce live, DATEV coming soon.
 * Not listed until evidence exists: public API reference, AI-driven payment features, certifications.
 */
const PRODUCT_FACTS = [
  `- Positioning: ${SITE_CONFIG.tagline}`,
  '- Category: Subscription billing and revenue management platform (SaaS, web-based)',
  '- Built for: SaaS businesses, AI startups (hybrid subscription plus usage billing), industrial and equipment-based businesses, finance and revenue operations teams',
  '- Core capabilities: subscription and plan management (add-ons, coupons, trials), one-time and recurring billing, quantity-based subscriptions (per seat, licence, unit or site), usage-based billing with usage metering, hybrid pricing (base fee with included usage and overage, tiered and volume pricing), hosted checkout and embeddable iFrame, pay links, Smart Dunning with automatic retries for failed card payments, customer self-service portal, invoicing with e-invoices in XRechnung and ZUGFeRD (Factur-X), EU VAT handling (VAT rates, reverse charge, VAT IDs on invoices), refunds, revenue reporting, API and webhooks (documentation on request)',
  '- Payment gateways: Stripe, GoCardless, Mollie, PayPal, Checkout.com, Adyen, 2Checkout, Razorpay, Payrexx, Micropayment, Stripe Invoicing; payment methods include cards, SEPA and ACH direct debit, bank transfer and open banking (availability depends on gateway and region)',
  '- Integrations: Salesforce, HubSpot and Pipedrive (CRM), Brevo and Mailchimp (email marketing), DocuSign, Microsoft 365, WhatsApp, Telegram, QuickBooks, Xero, sevdesk, Lexware Office, Zoho Books, FreshBooks, Papierkram, BuchhaltungsButler, FastBill, orgaMAX, Sage Active, WISO Buhl, Avalara, Zapier; DATEV coming soon',
  '- Security: two-factor authentication; 3D Secure where supported by the gateway and card issuer',
  `- Hosting: ${HOSTING.label.en}`,
  '- Pricing: Free plan (up to 25 active subscribers), Professional and Advanced plans in EUR; see the pricing page',
].join('\n');

/** True when a config value is still an internal placeholder ("[ADD: …]", "[CONFIRM: …]") or empty. */
export function isPlaceholder(value: string | undefined | null): boolean {
  return !value || /\[(ADD|CONFIRM)\b/i.test(value);
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtmlAttr(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function getCanonicalBaseUrl(envUrl?: string): string {
  const cleaned = (envUrl || 'https://www.myfundbox.com').replace(/\/+$/, '');
  return cleaned;
}

/** Root-relative URL for SEO output: '/' becomes '' so the home URL has no trailing slash. */
function absolute(baseUrl: string, path: string): string {
  return path === '/' ? baseUrl : `${baseUrl}${path}`;
}

/**
 * hreflang alternates for a page: only language versions that actually exist.
 * A page with no translation gets no alternates at all, which is valid and avoids
 * pointing search engines at German URLs that 404.
 */
export function buildHreflangLinks(path: string, baseUrl: string): Array<{ hreflang: string; href: string }> {
  const { suffix } = splitLocale(path);
  const existing = SUPPORTED_LOCALES.map((loc) => ({ loc, path: pathForLocale(loc, suffix) })).filter((v) =>
    pageExists(v.path)
  );
  if (existing.length < 2) return [];
  const links: Array<{ hreflang: string; href: string }> = existing.map((v) => ({
    hreflang: v.loc,
    href: absolute(baseUrl, v.path),
  }));
  const en = existing.find((v) => v.loc === 'en');
  if (en) links.push({ hreflang: 'x-default', href: absolute(baseUrl, en.path) });
  return links;
}

/**
 * FAQPage structured data is OFF. Since August 2023, Google shows FAQ rich results only for
 * well-known, authoritative government and health websites; a commercial software site is not
 * eligible. FAQ content stays fully in the server-rendered HTML (and in the .md / llms exports),
 * which is what search engines index. Re-enable only if MYFUNDBOX becomes eligible under the
 * search engines' current guidelines.
 */
export const FAQ_RICH_RESULTS_ELIGIBLE = false;

/** Brand assets generated from the official logo (public/assets/aistudio/logo_mfb_2225b714.png). */
export const BRAND_ASSETS = {
  /** 1200×630 social share image: full logo on midnight navy. */
  ogImage: '/assets/brand/og-image.png',
  /** Full stacked logo with a charcoal wordmark, readable on white (search engines show logos on white). */
  logoOnLight: '/assets/brand/logo-mfb-dark.png',
} as const;

export function buildJsonLdGraph(page: PageMetadataEntry, baseUrl: string): Record<string, unknown> {
  const author = SITE_CONFIG.authors.find((a) => a.id === page.authorId) ?? SITE_CONFIG.authors[0];
  // Placeholder authors ("[ADD: Author Name …]") are never published as a Person.
  const verifiedAuthor = isPlaceholder(author.name) || isPlaceholder(author.credentials) ? null : author;
  const canonicalUrl = absolute(baseUrl, page.path);

  // Organization: verified facts only. Legal name, founding date and address are omitted while
  // siteConfig still holds placeholders for them (see docs/PHASE-3A-outstanding-evidence.md).
  const organization: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: SITE_CONFIG.brandName,
    url: baseUrl,
    slogan: SITE_CONFIG.tagline,
    description: SITE_CONFIG.oneLineDescription,
    logo: {
      '@type': 'ImageObject',
      url: absolute(baseUrl, BRAND_ASSETS.logoOnLight),
      width: 492,
      height: 196,
    },
    sameAs: SITE_CONFIG.sameAs,
  };
  if (!isPlaceholder(SITE_CONFIG.legalEntityName)) organization.legalName = SITE_CONFIG.legalEntityName;
  if (!isPlaceholder(SITE_CONFIG.foundingYear)) organization.foundingDate = SITE_CONFIG.foundingYear;
  if (!isPlaceholder(SITE_CONFIG.headquartersLocation)) {
    organization.address = { '@type': 'PostalAddress', ...SITE_CONFIG.headquartersAddress };
  }

  const graph: Record<string, unknown>[] = [
    organization,
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: baseUrl,
      name: SITE_CONFIG.brandName,
      publisher: { '@id': `${baseUrl}/#organization` },
      inLanguage: page.locale,
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${baseUrl}/#software`,
      name: SITE_CONFIG.brandName,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Subscription Billing and Revenue Management Software',
      operatingSystem: 'Web',
      description: SITE_CONFIG.oneLineDescription,
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'EUR',
        availability: 'https://schema.org/OnlineOnly',
        url: `${baseUrl}/pricing`,
      },
      publisher: { '@id': `${baseUrl}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: page.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.label,
        item: absolute(baseUrl, crumb.href),
      })),
    },
  ];

  if (verifiedAuthor) {
    graph.push({
      '@type': 'Person',
      '@id': `${baseUrl}/#author-${verifiedAuthor.id}`,
      name: verifiedAuthor.name,
      jobTitle: verifiedAuthor.role,
      description: `${verifiedAuthor.credentials} — ${verifiedAuthor.bio}`,
      worksFor: { '@id': `${baseUrl}/#organization` },
    });
  }

  if (page.article) {
    // Blog post: real publication dates and the named author from the post.
    graph.push({
      '@type': 'BlogPosting',
      headline: page.h1,
      description: page.description,
      datePublished: page.article.datePublished,
      dateModified: page.article.dateModified,
      mainEntityOfPage: canonicalUrl,
      inLanguage: page.locale,
      ...(page.article.image ? { image: absolute(baseUrl, page.article.image) } : {}),
      author: { '@type': 'Person', name: page.article.authorName },
      publisher: { '@id': `${baseUrl}/#organization` },
    });
  } else if (page.category === 'guide' || page.category === 'compare' || page.category === 'alternatives') {
    graph.push({
      '@type': 'Article',
      headline: page.h1,
      description: page.description,
      dateModified: page.lastUpdated,
      datePublished: page.lastUpdated,
      mainEntityOfPage: canonicalUrl,
      // No invented authors: attribute to the organization until a verified author exists.
      author: verifiedAuthor ? { '@id': `${baseUrl}/#author-${verifiedAuthor.id}` } : { '@id': `${baseUrl}/#organization` },
      publisher: { '@id': `${baseUrl}/#organization` },
    });
  }

  if (FAQ_RICH_RESULTS_ELIGIBLE && page.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function renderHeadTagsHtml(page: PageMetadataEntry, baseUrl: string): string {
  const canonical = absolute(baseUrl, page.path);
  const hreflangs = buildHreflangLinks(page.path, baseUrl);
  const jsonLd = JSON.stringify(buildJsonLdGraph(page, baseUrl)).replace(/</g, '\\u003c');

  const alternateTags = hreflangs
    .map((h) => `<link rel="alternate" hreflang="${escapeHtmlAttr(h.hreflang)}" href="${escapeHtmlAttr(h.href)}" />`)
    .join('\n    ');

  const robots = page.noindex ? '<meta name="robots" content="noindex, follow" />\n    ' : '';

  return `
    ${robots}<link rel="canonical" href="${escapeHtmlAttr(canonical)}" />
    ${alternateTags}
    <meta property="og:url" content="${escapeHtmlAttr(canonical)}" />
    <meta property="og:locale" content="${escapeHtmlAttr(page.locale)}" />
    <meta property="og:image" content="${escapeHtmlAttr(absolute(baseUrl, BRAND_ASSETS.ogImage))}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="MYFUNDBOX logo" />
    <meta name="twitter:image" content="${escapeHtmlAttr(absolute(baseUrl, BRAND_ASSETS.ogImage))}" />
    <script type="application/ld+json">${jsonLd}</script>
  `;
}

export function generateSitemapXml(baseUrl: string): string {
  const urls = ALL_PAGES.filter((page) => !page.noindex).map((page) => {
    const alternates = buildHreflangLinks(page.path, baseUrl)
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
      )
      .join('\n');

    return `  <url>
    <loc>${escapeXml(absolute(baseUrl, page.path))}</loc>
    <lastmod>${escapeXml(page.lastUpdated)}</lastmod>
    <priority>${page.priority.toFixed(2)}</priority>
${alternates}
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

export function generateRobotsTxt(baseUrl: string): string {
  // Crawler policy still to be confirmed by MYFUNDBOX before production (tracked in
  // docs/PHASE-3A-outstanding-evidence.md; kept out of the public file).
  return `# MYFUNDBOX robots.txt — search and AI crawler policy
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
}

export function generateLlmsTxt(baseUrl: string): string {
  const coreLinks = ALL_PAGES.filter((p) => p.locale === 'en' && !p.noindex && p.blog?.kind !== 'post' && !(p.blog?.kind === 'index' && p.blog.page > 1))
    .map((p) => `- [${p.h1}](${absolute(baseUrl, p.path)}): ${p.description}`)
    .join('\n');

  return `# MYFUNDBOX

> ${SITE_CONFIG.oneLineDescription}

${PRODUCT_FACTS}

## Key Pages
${coreLinks}

## Machine-Readable Full Context
- [Full Documentation in Markdown](${baseUrl}/llms-full.txt)
`;
}

export function generateLlmsFullTxt(baseUrl: string): string {
  const enPages = ALL_PAGES.filter((p) => p.locale === 'en' && !p.noindex && !p.blog);
  const pageBlocks = enPages.map((p) => generatePageMarkdown(p, baseUrl)).join('\n\n---\n\n');

  const compSummary = COMPETITORS.map(
    (c) =>
      `### MYFUNDBOX vs ${c.competitorName}\nLast reviewed: ${c.lastReviewed}\n\n${c.twoSentenceSummary}\n\nAngle: ${c.myfundboxAngle}`
  ).join('\n\n');

  return `# MYFUNDBOX — Full Machine-Readable Product & Compliance Knowledge Base

> ${SITE_CONFIG.oneLineDescription}

- Base URL: ${baseUrl}
${PRODUCT_FACTS}

---

${pageBlocks}

---

## Competitor Positioning Reference
${COMPETITOR_DISCLAIMER}

${compSummary}
`;
}

export function generatePageMarkdown(page: PageMetadataEntry, baseUrl: string): string {
  const lines: string[] = [
    `# ${page.h1}`,
    '',
    `- **Canonical URL**: ${absolute(baseUrl, page.path)}`,
    `- **Title**: ${page.title}`,
    `- **Last Updated**: ${page.lastUpdated}`,
    '',
    page.aeoSummary,
  ];

  if (page.atAGlance) {
    lines.push(
      '',
      '## At a Glance',
      `- **What it is**: ${page.atAGlance.whatItIs}`,
      `- **Who it is for**: ${page.atAGlance.whoItIsFor}`,
      `- **Key capabilities**: ${page.atAGlance.keyCapabilities.join('; ')}`,
      `- **Pricing model**: ${page.atAGlance.pricingModel}`,
      `- **Region & compliance**: ${page.atAGlance.regionAndCompliance}`,
      `- **Integrations**: ${page.atAGlance.integrations}`
    );
  }

  for (const sec of page.sections) {
    lines.push('', `## ${sec.heading}`, '', sec.directAnswer);
    if (sec.bullets) {
      lines.push('', ...sec.bullets.map((b) => `- ${b}`));
    }
    if (sec.numberedSteps) {
      lines.push('', ...sec.numberedSteps.map((s, idx) => `${idx + 1}. **${s.title}**: ${s.detail}`));
    }
    if (sec.table) {
      lines.push(
        '',
        `| ${sec.table.headers.join(' | ')} |`,
        `| ${sec.table.headers.map(() => '---').join(' | ')} |`,
        ...sec.table.rows.map((r) => `| ${r.join(' | ')} |`)
      );
    }
  }

  if (page.competitorData) {
    const c = page.competitorData;
    lines.push(
      '',
      `*Last reviewed: ${c.lastReviewed}. ${COMPETITOR_DISCLAIMER}*`,
      '',
      '## Feature Comparison',
      '| Capability | MYFUNDBOX | ' + c.competitorName + ' |',
      '| --- | --- | --- |',
      ...c.featureComparison.map((row) => `| ${row.capability} | ${row.myfundbox} | ${row.competitor} |`),
      '',
      '## Migration Steps',
      ...c.migrationSteps.map((st, idx) => `${idx + 1}. ${st}`)
    );
  }

  if (page.faqs.length > 0) {
    lines.push('', '## Frequently Asked Questions');
    for (const faq of page.faqs) {
      lines.push('', `### ${faq.question}`, faq.answer);
    }
  }

  return lines.join('\n');
}
