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
import { join } from 'node:path';

/*
 * Renders the homepage exactly as SSR / the static build does and checks product-truth rules,
 * heading structure and links. Guards the Phase 3A rules in src/data/homepageContent.ts.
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

test('Section 3 (the challenge): approved copy, one H2 + four H3s, directly after the customer logos', () => {
  const html = render('/');
  const start = html.indexOf('<section aria-labelledby="problem-heading"');
  assert.ok(start > 0, 'section is rendered');
  const prevStart = html.lastIndexOf('<section', start - 1);
  assert.ok(html.slice(prevStart, prevStart + 200).includes('customers-heading'), 'follows the customer logo section');
  const section = html.slice(start, html.indexOf('</section>', start));
  const text = textOf(section).replace(/\s+/g, ' ').replace(/’/g, "'");
  for (const copy of [
    'The challenge',
    "Growing Recurring Revenue Shouldn't Mean Growing Complexity.",
    'As your business grows, managing subscriptions, payments and billing across disconnected systems becomes harder. Small operational gaps can turn into missed payments, manual work and limited visibility.',
    'Disconnected Systems',
    'Multiple tools for subscriptions, payments and billing make operations difficult to coordinate.',
    'Failed Payments',
    'Payment failures can interrupt recurring revenue and require time-consuming follow-ups.',
    'Complex Billing',
    'Different pricing models and billing schedules make managing customer payments more complicated.',
    'Limited Revenue Visibility',
    'Scattered billing and payment information makes it harder to understand business performance.',
    'Your revenue operations deserve a better way to work.',
  ]) {
    assert.ok(text.includes(copy), `missing: ${copy}`);
  }
  assert.equal((section.match(/<h2[\s>]/g) ?? []).length, 1, 'one H2');
  assert.equal((section.match(/<h3[\s>]/g) ?? []).length, 4, 'one H3 per problem card');
  // No screenshots or illustrations: the only image is the small MYFUNDBOX mark on the bridge link.
  const imgs = section.match(/<img\b[^>]*>/g) ?? [];
  assert.ok(imgs.every((tag) => tag.includes('/assets/brand/mark-mfb.png')), 'no screenshots or illustrations');
  assert.ok(section.includes('href="#platform"'), 'bridges into the platform section');
});

test('Section 4 (platform overview): approved copy, six capabilities, after Section 3, real links only', () => {
  for (const path of ['/', '/de']) {
    const html = render(path);
    const start = html.indexOf('aria-labelledby="platform-intro-heading"');
    const sectionStart = html.lastIndexOf('<section', start);
    const prevStart = html.lastIndexOf('<section', sectionStart - 1);
    assert.ok(html.slice(prevStart, prevStart + 200).includes('problem-heading'), `${path}: follows Section 3`);
    assert.ok(html.slice(sectionStart, start).includes('id="platform"'), `${path}: keeps the #platform anchor Section 3 links to`);
    const section = html.slice(sectionStart, html.indexOf('</section>', start));
    assert.equal((section.match(/<h2[\s>]/g) ?? []).length, 1, `${path}: one H2`);
    assert.equal((section.match(/<h3[\s>]/g) ?? []).length, 6, `${path}: six capability H3s`);
    // Every card link is a real page or the live integrations index.
    for (const [, href] of section.matchAll(/href="([^"]+)"/g)) {
      const h = href.replace(/&amp;/g, '&');
      if (h.startsWith(LIVE_SITE_ORIGIN)) assert.ok(LIVE_INTEGRATION_PATHS.includes(h.slice(LIVE_SITE_ORIGIN.length) as never), `${path}: ${h} is live`);
      else assert.ok(pageExists(h), `${path}: ${h} is a page`);
    }
  }
  const text = textOf(render('/')).replace(/\s+/g, ' ');
  for (const copy of [
    'The MYFUNDBOX platform',
    'One Platform. Connected Revenue Operations.',
    'Manage subscriptions, billing, payments and customer revenue operations through one connected platform. Bring essential processes together and gain better control over how your business collects and manages revenue.',
    'Subscription Management', 'Create and manage subscription plans, customer subscriptions and recurring billing cycles.',
    'Flexible Billing', 'Support recurring, one-time, instalment, quantity-based and usage-based billing models.',
    'Payment Orchestration', 'Connect payment providers and manage payment collection for your business.',
    'Smart Dunning', 'Manage failed payment follow-ups and recovery workflows.',
    'Revenue Reporting', 'Access subscription revenue reports and billing information to understand business activity.',
    'Business Integrations', 'Connect accounting, payment and other business tools within your revenue operations.',
    'Everything works towards one goal: making revenue operations easier to manage as your business grows.',
  ]) {
    assert.ok(text.includes(copy), `missing: ${copy}`);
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
    for (const id of [
      'home-hero-heading',
      'customers-heading',
      'problem-heading',
      'platform-intro-heading',
      'capabilities-heading',
      'business-models-heading',
      'how-heading',
      'qtc-heading',
      'ecosystem-heading',
      'global-heading',
      'security-heading',
      'final-cta-heading',
    ]) {
      assert.ok(html.includes(`id="${id}"`), `${path} is missing section #${id}`);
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
