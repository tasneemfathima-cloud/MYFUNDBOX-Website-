import { INTEGRATION_PAGE_FOR_SLUG, LIVE_INTEGRATION_SLUGS } from './liveSite';

/**
 * Permanent (301) redirects that keep existing search rankings and inbound links working.
 *
 * 1. Legacy locale prefixes from earlier builds of this repo: /en/x → /x. FR and ES were
 *    dropped for launch, so /fr/x and /es/x also go to the English page /x.
 * 2. URLs from the live myfundbox.com whose page moves to a new URL (docs/02-sitemap-and-roadmap.md).
 * 3. Trailing slashes: /pricing/ → /pricing.
 *
 * A redirect only fires when its target page exists. While a new page is still unbuilt,
 * the old URL falls through to normal handling instead of 301-ing to a 404, and the
 * redirect switches on automatically once the page is added to the registry.
 */

/**
 * Remaining live-site pages (myfundbox.com sitemap, read 2026-12-09), each to its closest new
 * page. The /integrations index and /integrations/<slug> pages are NOT here: they must be rebuilt
 * at the same paths (see src/data/liveSite.ts).
 */
/**
 * Old myfundbox.com/integrations/<slug> pages (404 since at least 2026-12-22) → the page that now
 * covers each integration. Anchored targets go to the directory itself; /integrations/avalara is
 * a real page and is not redirected.
 */
const OLD_INTEGRATION_REDIRECTS: Readonly<Record<string, string>> = Object.fromEntries(
  LIVE_INTEGRATION_SLUGS.map((slug) => [`/integrations/${slug}`, INTEGRATION_PAGE_FOR_SLUG[slug].split('#')[0]] as const).filter(
    ([from, to]) => from !== to
  )
);

export const LIVE_SITEMAP_REDIRECTS: Readonly<Record<string, string>> = {
  // Product pages
  '/subscription-billing': '/subscription-management',
  '/customer-portal': '/subscription-management',
  '/pay-links': '/recurring-billing',
  '/how-it-works': '/product',
  '/checkout': '/pricing',
  '/product/enterprise': '/pricing',
  '/product/premium': '/pricing',
  '/product/professional': '/pricing',
  '/startup-program': '/pricing',
  '/myfundbox-vs-stripe': '/compare/myfundbox-vs-stripe-revenue-recognition',
  // Payment partner pages
  '/payment-gateways': '/integrations/payment-gateways',
  '/mollie': '/integrations/payment-gateways',
  '/gocardless-payment-partner': '/integrations/payment-gateways',
  '/partner/global-partner': '/integrations/payment-gateways',
  // Segment pages
  '/saas': '/solutions/saas',
  '/e-learning': '/solutions/memberships',
  '/coaches': '/solutions/memberships',
  '/membership-management': '/solutions/memberships',
  '/pricing-pages/membership-management': '/solutions/memberships',
  '/smbs': '/',
  '/europe': '/',
  '/other': '/',
  // Retired fundraising products and their pricing pages
  '/mfb-donate': '/',
  '/money-pool': '/',
  '/fb-campaign': '/',
  '/water-well-management': '/',
  '/school-management': '/',
  '/sponsorship-management': '/',
  '/pricing-pages/mfb-donate': '/',
  '/pricing-pages/money-pool': '/',
  '/pricing-pages/water-well': '/',
  '/pricing-pages/school-management-pricing': '/',
  '/pricing-pages/sponsorship-management': '/',
  // Company pages
  '/about-pages/company': '/about',
  '/about-pages/history': '/about',
  '/about-pages/leadership-team': '/about',
  '/about-pages/achievements-recognition': '/about',
  '/about-pages/products-services': '/about',
  '/about-pages/contact': '/contact',
  '/affiliate-program': '/contact',
  '/agb': '/terms-of-service',
  // E-books and standalone articles
  '/e-book-myfundbox': '/resources',
  '/the-future-of-healthcare-an-e-book-to-patient-centered-revolution': '/resources',
  '/the-rise-of-e-learning-subscription-boxes-a-trend-worth-watching': '/blog-myfundbox',
  '/how-subscription-billing-con-drive-growth-in-the-wellness': '/blog-myfundbox',
  '/mastering-subscription-billing-for-business-growth': '/blog-myfundbox',
  '/maximizing-recurring-revenue': '/blog-myfundbox',
  // Author pages (the new blog has no author pages)
  '/author/asma-zahra': '/blog-myfundbox',
  '/author/asra-anjum': '/blog-myfundbox',
  '/author/sajitha': '/blog-myfundbox',
  '/author/yasmeen-thimir': '/blog-myfundbox',
  // These entries send /de/<page> to the English page while it has no German version (/de/imprint has one).
  '/imprint': '/imprint',
  '/privacy-policy': '/privacy-policy',
  '/terms-of-service': '/terms-of-service',
  // Duplicate German posts on the live blog, merged into one post each (only the /de form exists).
  '/post/warum-wachsende-startups-auf-myfundbox-lexware-office-fur-smartere-finanzen-setzen-2':
    '/post/warum-wachsende-startups-auf-myfundbox-lexware-office-fur-smartere-finanzen-setzen',
  '/post/von-start-ups-zu-giganten-wie-abonnementmodelle-das-unternehmenswachstum-neu-definieren':
    '/post/von-startups-zu-giganten-wie-abonnementmodelle-das-unternehmenswachstum-neu-definieren',
};

/** Live-site path → new path. Applied to English paths and to the suffix of /de paths. */
export const LIVE_SITE_REDIRECTS: Readonly<Record<string, string>> = {
  '/recurring-payments': '/recurring-billing',
  '/manage-plans': '/subscription-management',
  '/trial-management': '/subscription-management',
  '/pricing-pages/subscription-billing': '/pricing',
  '/security-compliance': '/security',
  // Retired legacy rev-rec sub-ledger paths redirected to matching billing pages
  '/product/revenue-recognition': '/subscription-management',
  // Pages deleted 2026-12-22. /revenue-analytics is not built yet and a redirect to a missing page
  // never fires, so these go to /product for now.
  '/product/revenue-reporting': '/product',
  '/product/revenue-forecasting': '/product',
  '/product/deferred-revenue-accruals': '/recurring-billing',
  '/product/integrations-api': '/developers',
  // Digital services retired 2026-12-03 (no longer a target segment).
  '/solutions/digital-services': '/',
  '/solutions/digital-businesses': '/',
  // Agencies and Finance Teams & CFOs pages removed 2026-12-22 (not linked, not a target segment).
  '/solutions/agencies': '/',
  '/solutions/finance-teams-cfo': '/',
  // The placeholder /blog page was replaced by the migrated Webflow blog (2026-12-09).
  '/blog': '/blog-myfundbox',

  ...LIVE_SITEMAP_REDIRECTS,
  ...OLD_INTEGRATION_REDIRECTS,
};

/**
 * Live-site paths that hand off to the MYFUNDBOX app. These are temporary (302) redirects:
 * the app URL is provisional ("for now"), so browsers and search engines must not cache it
 * permanently. Query strings (e.g. UTM tags) are passed through to the app.
 */
export const APP_HANDOFF_PATHS: Readonly<Record<string, 'login' | 'signUp'>> = {
  '/login-mfb': 'login',
  '/sign-up': 'signUp',
  '/de/login-mfb': 'login',
  '/de/sign-up': 'signUp',
};

/** Adds `query` ('?a=1&b=2' or '') to `url`, merging with any query `url` already has. */
export function appendQuery(url: string, query: string): string {
  const q = query.replace(/^\?/, '');
  if (!q) return url;
  return url + (url.includes('?') ? '&' : '?') + q;
}

const LEGACY_LOCALE_PREFIX = /^\/(en|fr|es)(?=\/|$)/;

/**
 * Returns the path to 301 to, or null if the request should be handled as is.
 * `pageExists` is injected so this stays a pure function and easy to test.
 */
export function resolveRedirect(rawPath: string, pageExists: (path: string) => boolean): string | null {
  const pathOnly = rawPath.split('?')[0].split('#')[0];
  let target = pathOnly.replace(/\/+$/, '') || '/';

  target = target.replace(LEGACY_LOCALE_PREFIX, '') || '/';

  const de = target.match(/^\/de(\/.*)?$/);
  if (de) {
    const suffix = de[1] || '/';
    const mapped = LIVE_SITE_REDIRECTS[suffix];
    // German page if it exists, otherwise the English one (better than a 404).
    if (mapped) target = pageExists(`/de${mapped === '/' ? '' : mapped}`) ? `/de${mapped === '/' ? '' : mapped}` : mapped;
  } else if (LIVE_SITE_REDIRECTS[target]) {
    target = LIVE_SITE_REDIRECTS[target];
  }

  if (target === pathOnly) return null;
  return pageExists(target) ? target : null;
}
