import test from 'node:test';
import assert from 'node:assert/strict';
import { pageExists, resolvePageByPath } from '../data/pagesRegistry';
import { APP_LINKS } from '../data/siteConfig';
import { LIVE_INTEGRATION_PATHS, LIVE_SITE_ORIGIN } from '../data/liveSite';
import { resolveRedirect } from '../data/redirects';
import {
  CLOUD_PROVIDERS,
  DATEV_COPY,
  PUBLISHED_GATEWAYS,
  QTC_STAGES,
  STRATEGIC_PATHS,
  TRUST_GROUPS,
} from '../data/strategicContent';
import { BANNED_CLAIMS, render, textOf } from './claimRules';

/*
 * Phase 3A addendum (2026-11-27): Quote-to-Cash, payment gateways, accounting & DATEV,
 * cloud ecosystem and trust & compliance. Guards the evidence rules in strategicContent.ts.
 */

const PATHS = Object.values(STRATEGIC_PATHS).flatMap((p) => [p, `/de${p}`]);

for (const path of PATHS) {
  test(`${path}: exists in EN and DE, is not redirected, and has one H1 matching the registry`, () => {
    assert.ok(pageExists(path), `${path} is not registered`);
    assert.equal(resolveRedirect(path, pageExists), null, `${path} would be redirected`);
    const html = render(path);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, 'exactly one <h1>');
    const h1Text = textOf(html.slice(html.indexOf('<h1'), html.indexOf('</h1>'))).replace(/\s+/g, ' ').trim();
    assert.equal(h1Text, resolvePageByPath(path)!.h1);
  });

  test(`${path}: no unverified claims or internal notes (page, metadata and FAQs)`, () => {
    const page = resolvePageByPath(path)!;
    const text = [textOf(render(path)), page.title, page.description, page.aeoSummary, JSON.stringify(page.sections), JSON.stringify(page.faqs)].join(' ');
    for (const re of BANNED_CLAIMS) assert.doesNotMatch(text, re, `${path} contains ${re}`);
  });

  test(`${path}: every link resolves (internal page, anchor, live integration page or app)`, () => {
    const html = render(path);
    const live = new Set(LIVE_INTEGRATION_PATHS.map((p) => LIVE_SITE_ORIGIN + p));
    assert.ok(html.includes(`href="${APP_LINKS.signUp.replace(/&/g, '&amp;')}"`), 'Get Started must use APP_LINKS.signUp');
    assert.doesNotMatch(html, /docs\.myfundbox\.com/);
    for (const m of html.matchAll(/href="([^"]+)"/g)) {
      const href = m[1].replace(/&amp;/g, '&');
      if (/^\/assets\/.+\.(png|svg|jpe?g|webp)$/.test(href)) continue;
      if (href.startsWith('#')) assert.ok(html.includes(`id="${href.slice(1)}"`), `anchor ${href} has no target`);
      else if (href.startsWith(LIVE_SITE_ORIGIN)) assert.ok(live.has(href), `${href} is not a live integration page`);
      else if (/^https?:/.test(href))
        assert.ok(href === APP_LINKS.signUp || href === APP_LINKS.login || /linkedin\.com|twitter\.com|youtube\.com/.test(href), `unexpected external link ${href}`);
      else assert.ok(pageExists(href.split('#')[0]), `internal link ${href} is not a page`);
    }
  });
}

test('Quote-to-Cash: all eight stages in order, quote and contract are not presented as MYFUNDBOX features', () => {
  for (const locale of ['en', 'de'] as const) {
    const stages = QTC_STAGES[locale];
    assert.deepEqual(
      stages.map((s) => s.key),
      ['quote', 'contract', 'subscription', 'billing', 'invoice', 'payment', 'dunning', 'accounting']
    );
    const support = Object.fromEntries(stages.map((s) => [s.key, s.support]));
    assert.equal(support.quote, 'yourTools');
    assert.equal(support.contract, 'yourTools');
    assert.equal(support.payment, 'nativeWithProvider', 'payments are processed by the connected provider');
    assert.equal(support.accounting, 'integration');
  }
  const html = render('/quote-to-cash');
  for (const label of ['In MYFUNDBOX', 'MYFUNDBOX + your provider', 'Via integration', 'Your existing tools']) assert.ok(html.includes(label), label);
});

test('homepage shows the Quote-to-Cash flow and links the new hub pages', () => {
  for (const [path, prefix] of [['/', ''], ['/de', '/de']] as const) {
    const html = render(path);
    // 2026-12-02 redesign: the flow is the hero's quote-to-revenue track (role="log").
    assert.ok(html.includes('role="log"'));
    for (const p of [STRATEGIC_PATHS.quoteToCash, STRATEGIC_PATHS.paymentGateways, STRATEGIC_PATHS.accounting, STRATEGIC_PATHS.cloud, STRATEGIC_PATHS.trust]) {
      assert.ok(html.includes(`href="${prefix}${p}"`), `${path} does not link ${prefix}${p}`);
    }
  }
});

test('payment gateways: only team-confirmed providers are published', () => {
  assert.deepEqual(
    PUBLISHED_GATEWAYS.map((g) => g.name),
    ['Stripe', 'GoCardless', 'Mollie', 'PayPal', 'Checkout.com', 'Adyen', '2Checkout', 'Razorpay', 'Payrexx', 'Micropayment', 'Stripe Invoicing']
  );
});

test('DATEV: dedicated section exists, without formats, methods or data scope', () => {
  for (const path of ['/integrations/accounting', '/de/integrations/accounting']) {
    const html = render(path);
    assert.ok(html.includes('id="datev"'), `${path} has no #datev section`);
  }
  const copy = JSON.stringify(DATEV_COPY);
  assert.doesNotMatch(copy, /\b(CSV|XML|ASCII|EXTF|API|SKR0?[34]|Buchungsstapel|real[- ]time|Echtzeit|automatic(ally)?|automatisch)\b/i);
});

test('cloud ecosystem: relationships are stated separately and no formal partnership is claimed', () => {
  for (const p of CLOUD_PROVIDERS) {
    assert.ok(p.relationships.length > 0, `${p.name} has no stated relationship`);
    assert.ok(!p.relationships.includes('partnership'), `${p.name}: formal partnership needs evidence`);
  }
  assert.deepEqual(CLOUD_PROVIDERS.find((p) => p.name === 'Google Cloud')?.relationships, ['hosting']);
  assert.deepEqual(CLOUD_PROVIDERS.find((p) => p.name === 'Microsoft Azure')?.relationships, ['marketplace']);
});

test('trust & compliance: four separate groups, and no certification is listed', () => {
  for (const locale of ['en', 'de'] as const) {
    assert.deepEqual(
      TRUST_GROUPS[locale].map((g) => g.key),
      ['certifications', 'practices', 'security', 'technical']
    );
    const certs = TRUST_GROUPS[locale].find((g) => g.key === 'certifications')!;
    assert.equal(certs.items.length, 1, 'only the "published with the document" statement');
  }
});
