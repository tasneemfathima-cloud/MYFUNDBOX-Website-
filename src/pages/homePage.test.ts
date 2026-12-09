import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../App';
import { pageExists, resolvePageByPath } from '../data/pagesRegistry';
import { APP_LINKS } from '../data/siteConfig';
import { LIVE_INTEGRATION_PATHS, LIVE_SITE_ORIGIN } from '../data/liveSite';
// Claim rules are shared with strategicPages.test.ts.
import { BANNED_CLAIMS, textOf } from './claimRules';
import { CUSTOMER_LOGOS } from '../data/customerLogos';
import { existsSync } from 'node:fs';
import { HOME_REDESIGN_COPY } from '../data/homeRedesignContent';
import { join } from 'node:path';

/*
 * Renders the homepage exactly as SSR / the static build does and checks product-truth rules,
 * heading structure and links. Guards the claim rules in src/data/homeRedesignContent.ts (2026-12-02
 * redesign) and src/data/homepageContent.ts (Phase 3A).
 */

const render = (path: string) => renderToString(React.createElement(App, { initialPath: path }));


test('customer logo marquee: exactly 20 verified logos, stored locally, directly below the hero', () => {
  assert.equal(CUSTOMER_LOGOS.length, 20);
  assert.equal(new Set(CUSTOMER_LOGOS.map((c) => c.name)).size, 20, 'no duplicate companies');
  // Integrations, gateways, marketplaces and technology providers are never customer logos.
  const notCustomers = /stripe|gocardless|mollie|paypal|checkout|instamojo|quickbooks|xero|sevdesk|lexware|avalara|zapier|proton|appsumo|google|microsoft|azure|datev/i;
  for (const c of CUSTOMER_LOGOS) {
    assert.doesNotMatch(`${c.name} ${c.logo}`, notCustomers, `${c.name} is not a customer logo`);
    assert.match(c.logo, /^\/assets\/customers\/[a-z0-9-]+\.(svg|png|webp)$/, `${c.name}: local asset, no hotlink`);
    assert.ok(existsSync(join('public', c.logo)), `${c.name}: ${c.logo} exists`);
    assert.match(c.website, /^https:\/\//);
  }
  const html = render('/');
  const heroEnd = html.indexOf('</section>', html.indexOf('aria-labelledby="home-hero-heading"'));
  const next = html.indexOf('<section', heroEnd);
  assert.ok(html.slice(next, next + 200).includes('aria-labelledby="customers-heading"'), 'marquee is the first section after the hero');
  assert.ok(html.includes('Trusted by Businesses Worldwide'));
  assert.ok(html.includes('Join businesses simplifying subscription billing and revenue management with MYFUNDBOX.'));
  for (const c of CUSTOMER_LOGOS) {
    // Each company is announced once (the looping copy is aria-hidden with empty alt text).
    assert.equal(html.split(`alt="${c.name.replace(/&/g, '&amp;')} logo"`).length - 1, 1, `${c.name} has one accessible logo`);
  }
});

test('redesign: hero renders the quote-to-revenue track finished on the server, labelled as illustrative', () => {
  for (const path of ['/', '/de'] as const) {
    const html = render(path);
    const copy = HOME_REDESIGN_COPY[path === '/' ? 'en' : 'de'].track;
    const start = html.indexOf('aria-labelledby="home-hero-heading"');
    const hero = html.slice(start, html.indexOf('</section>', start));
    const text = textOf(hero).replace(/\s+/g, ' ');
    assert.equal(copy.stops.length, 7);
    let at = -1;
    for (const s of copy.stops) {
      const i = text.indexOf(s.title, at + 1);
      assert.ok(i > at, `${path}: stop ${s.title} is in order`);
      at = i;
    }
    // SSR / no-JS: every stop done, every log line present, the declined payment shown as recovered.
    assert.ok(hero.includes('role="log"'), `${path}: activity log`);
    for (const s of copy.stops) assert.ok(text.includes(s.log), `${path}: log line ${s.log}`);
    assert.ok(!text.includes(copy.waiting), `${path}: no stop is still waiting`);
    assert.ok(text.includes(copy.paymentRecovered), `${path}: payment shown as paid on retry`);
    assert.ok(text.includes(copy.note), `${path}: illustrative note`);
    // Quote and contract are not presented as MYFUNDBOX features.
    assert.equal(copy.stops[0].owner === 'MYFUNDBOX' || copy.stops[1].owner === 'MYFUNDBOX', false);
  }
});

test('redesign: business model tabs are an accessible tab set with sample pricing', () => {
  for (const path of ['/', '/de']) {
    const html = render(path);
    const start = html.indexOf('aria-labelledby="models-heading"');
    const section = html.slice(start, html.indexOf('</section>', start));
    assert.ok(section.includes('role="tablist"'));
    assert.equal((section.match(/role="tab"/g) ?? []).length, 3, `${path}: three tabs (Digital removed 2026-12-03)`);
    assert.equal((section.match(/aria-selected="true"/g) ?? []).length, 1, `${path}: one selected tab`);
    assert.ok(section.includes('role="tabpanel"'));
    assert.match(textOf(section), /Sample pricing|Beispielpreise/, `${path}: prices are labelled as samples`);
  }
});

test('redesign: API is mentioned without a public reference or endpoints (docs on request)', () => {
  for (const path of ['/', '/de']) {
    const text = textOf(render(path));
    assert.doesNotMatch(text, /\/v1\/|billing API|API docs|Billing-API/i, `${path} mentions an API`);
  }
});

test('redesign: the FAQ renders every registry FAQ (same as the structured data)', () => {
  for (const path of ['/', '/de']) {
    const html = render(path);
    const page = resolvePageByPath(path)!;
    const start = html.indexOf('aria-labelledby="faq-heading"');
    const section = textOf(html.slice(start, html.indexOf('</section>', start))).replace(/\s+/g, ' ');
    assert.ok(page.faqs.length >= 5);
    for (const f of page.faqs) assert.ok(section.includes(f.question.replace(/&/g, '&')), `${path}: ${f.question}`);
  }
});

for (const path of ['/', '/de']) {
  test(`homepage ${path}: no unverified claims or internal notes in the rendered page`, () => {
    const text = textOf(render(path));
    for (const re of BANNED_CLAIMS) assert.doesNotMatch(text, re, `${path} contains ${re}`);
  });

  test(`homepage ${path}: one H1 matching the registry, and the approved sections are present`, () => {
    const html = render(path);
    const h1s = html.match(/<h1[\s>]/g) ?? [];
    assert.equal(h1s.length, 1, 'exactly one <h1>');
    const page = resolvePageByPath(path)!;
    const h1Text = textOf(html.slice(html.indexOf('<h1'), html.indexOf('</h1>'))).replace(/\s+/g, ' ').trim();
    assert.equal(h1Text, page.h1);
    // 2026-12-02 redesign: sections in this order.
    let prev = -1;
    for (const id of [
      'home-hero-heading',
      'customers-heading',
      'models-heading',
      'capabilities-heading',
      'setup-heading',
      'integrations-heading',
      'trust-heading',
      'faq-heading',
      'final-cta-heading',
    ]) {
      const at = html.indexOf(`id="${id}"`);
      assert.ok(at > 0, `${path} is missing section #${id}`);
      assert.ok(at > prev, `${path}: #${id} is out of order`);
      prev = at;
    }
  });

  test(`homepage ${path}: Get Started / Login keep the existing app URLs and every link resolves`, () => {
    const html = render(path);
    const signUp = APP_LINKS.signUp.replace(/&/g, '&amp;');
    assert.ok(html.includes(`href="${signUp}"`), 'Get Started must use APP_LINKS.signUp');
    assert.ok(html.includes(`href="${APP_LINKS.login.replace(/&/g, '&amp;')}"`), 'Login must use APP_LINKS.login');
    assert.doesNotMatch(html, /docs\.myfundbox\.com/, 'docs.myfundbox.com is an empty placeholder; do not link it');

    const live = new Set(LIVE_INTEGRATION_PATHS.map((p) => LIVE_SITE_ORIGIN + p));
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
    assert.ok(hrefs.length > 20);
    for (const href of hrefs) {
      if (/^\/assets\/.+\.(png|svg|jpe?g|webp)$/.test(href)) continue; // SVG <image href>, not a link
      if (href.startsWith('#')) {
        assert.ok(html.includes(`id="${href.slice(1)}"`), `anchor ${href} has no target`);
      } else if (href.startsWith(LIVE_SITE_ORIGIN + '/integrations') || href.startsWith(LIVE_SITE_ORIGIN + '/de/integrations')) {
        assert.ok(live.has(href), `${href} is not a live integration page`);
      } else if (/^https?:/.test(href)) {
        assert.ok(
          href === APP_LINKS.signUp || href === APP_LINKS.login || /linkedin\.com|twitter\.com|youtube\.com/.test(href),
          `unexpected external link ${href}`
        );
      } else {
        assert.ok(pageExists(href.split('#')[0]), `internal link ${href} is not a page`);
      }
    }
  });
}
