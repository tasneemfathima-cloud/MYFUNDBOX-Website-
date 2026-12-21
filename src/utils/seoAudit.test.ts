import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_PAGES, MAX_TITLE_LENGTH } from '../data/pagesRegistry';
import { generateLlmsTxt, generateSitemapXml, renderHeadTagsHtml } from './seoGenerators';
import { render, textOf } from '../pages/claimRules';

/*
 * Guards from the 2026-12-03 site audit:
 *  - titles between 30 and 60 characters (too long / too short <title>),
 *  - URL slug words appear in the title ("poorly formatted URL" keyword check),
 *  - placeholder legal pages and the changelog are noindex and left out of the sitemap,
 *  - /about carries real content (low word count).
 */

const BASE = 'https://web.myfundbox.com';
const PLACEHOLDER_PAGES = ['/privacy-policy', '/terms-of-service', '/cookies', '/dpa', '/changelog', '/case-studies'];

test('every page title is between 30 and 60 characters', () => {
  for (const p of ALL_PAGES) {
    assert.ok(p.title.length <= MAX_TITLE_LENGTH, `${p.path} title is ${p.title.length} chars: ${p.title}`);
    assert.ok(p.title.length >= 30, `${p.path} title is ${p.title.length} chars: ${p.title}`);
  }
});

test('URL slug words appear in the title of pages the audit flagged', () => {
  const cases: Record<string, RegExp[]> = {
    '/security': [/security/i],
    '/de/security': [/security/i],
    '/cookies': [/cookies/i],
    '/solutions/finance-teams-cfo': [/finance teams/i, /cfo/i],
    '/de/integrations/accounting': [/accounting/i, /integration/i],
    '/de/integrations/payment-gateways': [/payment-gateway/i, /integration/i],
  };
  for (const [path, words] of Object.entries(cases)) {
    const page = ALL_PAGES.find((p) => p.path === path);
    assert.ok(page, `${path} exists`);
    for (const w of words) assert.match(page!.title, w, `${path} title "${page!.title}" lacks ${w}`);
  }
});

test('placeholder pages are noindex and left out of the sitemap and llms.txt', () => {
  const sitemap = generateSitemapXml(BASE);
  const llms = generateLlmsTxt(BASE);
  for (const path of PLACEHOLDER_PAGES) {
    const page = ALL_PAGES.find((p) => p.path === path);
    assert.ok(page?.noindex, `${path} is noindex`);
    assert.match(renderHeadTagsHtml(page!, BASE), /<meta name="robots" content="noindex, follow" \/>/);
    assert.ok(!sitemap.includes(`<loc>${BASE}${path}</loc>`), `${path} is in the sitemap`);
    assert.ok(!llms.includes(`(${BASE}${path})`), `${path} is in llms.txt`);
  }
});

test('indexable pages carry no robots noindex tag', () => {
  for (const p of ALL_PAGES.filter((x) => !x.noindex)) {
    assert.doesNotMatch(renderHeadTagsHtml(p, BASE), /noindex/, `${p.path} is noindex`);
  }
});

test('/imprint is complete: indexable, real company details, no placeholders', () => {
  const html = render('/imprint');
  const main = textOf(html.slice(html.indexOf('id="main-content"'), html.indexOf('<footer')));
  assert.doesNotMatch(main, /\[(ADD|CONFIRM)/);
  for (const fact of ['MYFUNDBOX GmbH', 'Porschestraße 2c, 38440 Wolfsburg', 'HRB 207466', 'DE 320324101', 'Aafreen Kauser']) {
    assert.ok(main.includes(fact), `imprint is missing ${fact}`);
  }
});

test('/about has substantial content and no placeholders', () => {
  const html = render('/about');
  const main = textOf(html.slice(html.indexOf('id="main-content"'), html.indexOf('<footer')));
  assert.ok(main.split(/\s+/).filter(Boolean).length >= 400, 'about page is thin');
  assert.doesNotMatch(main, /\[(ADD|CONFIRM)/);
});
