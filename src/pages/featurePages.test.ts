import test from 'node:test';
import assert from 'node:assert/strict';
import { render, textOf, BANNED_CLAIMS } from './claimRules';
import { pageExists } from '../data/pagesRegistry';
import { resolveRedirect } from '../data/redirects';
import { FEATURE_PATHS } from '../data/featurePages';

/*
 * Content update of 2026-12-03 (docs/PHASE-3A-outstanding-evidence.md §10):
 * hybrid billing for AI, API & webhooks, e-invoicing, Salesforce live, DATEV coming soon,
 * digital services removed.
 */

const NEW_PAGES = Object.values(FEATURE_PATHS).flatMap((p) => [p, `/de${p}`]);
const mainText = (path: string) => {
  const html = render(path);
  return textOf(html.slice(html.indexOf('id="main-content"'), html.indexOf('<footer'))).replace(/\s+/g, ' ');
};

for (const path of NEW_PAGES) {
  test(`${path}: renders with one h1, real content and no banned claims`, () => {
    assert.ok(pageExists(path), `${path} is registered`);
    const html = render(path);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1);
    const text = mainText(path);
    assert.ok(text.split(' ').length >= 300, `${path} is thin`);
    for (const re of BANNED_CLAIMS) assert.doesNotMatch(textOf(html), re, `${path} contains ${re}`);
  });
}

test('AI page covers hybrid pricing models and leaves out prepaid credits', () => {
  const text = mainText(FEATURE_PATHS.aiBilling);
  for (const re of [/overage/i, /included/i, /tiered/i, /volume/i, /tokens/i, /API calls/i, /GPU minutes/i, /per seat/i]) {
    assert.match(text, re, `AI page lacks ${re}`);
  }
  assert.doesNotMatch(text, /credit/i);
});

test('API page says documentation is on request and names no endpoints or docs site', () => {
  const html = render(FEATURE_PATHS.api);
  assert.match(textOf(html), /on request/i);
  assert.doesNotMatch(html, /docs\.myfundbox\.com|\/v1\//);
});

test('e-invoicing page names XRechnung, ZUGFeRD and reverse charge', () => {
  const text = mainText(FEATURE_PATHS.eInvoicing);
  for (const re of [/XRechnung/, /ZUGFeRD/, /Factur-X/, /reverse charge/i, /VAT ID/]) assert.match(text, re);
});

test('DATEV is only ever described as coming soon on current pages', () => {
  const pages = ['/', '/de', '/about', '/quote-to-cash', '/de/quote-to-cash', ...NEW_PAGES];
  for (const path of pages) {
    for (const sentence of mainText(path).split(/(?<=[.!?])\s+/)) {
      if (!/DATEV/.test(sentence) || /\?$/.test(sentence)) continue;
      assert.match(sentence, /coming soon|soon|demnächst|not yet|noch nicht/i, `${path}: "${sentence.slice(0, 140)}"`);
    }
  }
  for (const path of ['/integrations/accounting', '/de/integrations/accounting']) {
    assert.match(mainText(path), /DATEV (integration: coming soon|-Integration: demnächst)|DATEV-Integration: demnächst/i);
  }
});

test('homepage links the new pages and Salesforce, and has no Digital tab', () => {
  for (const path of ['/', '/de']) {
    const html = render(path);
    for (const href of Object.values(FEATURE_PATHS)) assert.ok(html.includes(`href="${path === '/' ? '' : '/de'}${href}"`), `${path} does not link ${href}`);
    assert.match(textOf(html), /Salesforce/);
    const start = html.indexOf('aria-labelledby="models-heading"');
    const tabs = textOf(html.slice(start, html.indexOf('</section>', start)));
    assert.doesNotMatch(tabs, /\bDigital\b/);
  }
});

test('digital services is retired and redirected; the legacy API page points to /developers', () => {
  for (const path of ['/solutions/digital-services', '/solutions/digital-businesses', '/product/integrations-api']) {
    assert.equal(pageExists(path), false, `${path} still exists`);
  }
  assert.equal(resolveRedirect('/solutions/digital-services', pageExists), '/');
  assert.equal(resolveRedirect('/product/integrations-api', pageExists), '/developers');
  assert.doesNotMatch(textOf(render('/')), /digital services|digital businesses/i);
});
