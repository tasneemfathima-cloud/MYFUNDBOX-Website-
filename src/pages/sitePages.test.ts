import test from 'node:test';
import assert from 'node:assert/strict';
import { render, textOf, BANNED_CLAIMS } from './claimRules';

/*
 * Guards from the 2026-12-02 design review of the inner pages:
 *  - English pages render English (German-only strings used to leak onto /pricing, /product and /book-a-demo).
 *  - No withheld claims (ISO 27001 and "DSGVO-konform" were on /book-a-demo).
 *  - No link to docs.myfundbox.com, which is still an empty placeholder.
 *  - Reviewer placeholders ("[ADD: …]") are never shown in the page byline.
 */

const ENGLISH_PAGES = ['/product', '/pricing', '/book-a-demo'];
const GERMAN_TELLS = /\b(Monat|Umsatzprovision|Umsatzabzug|Umsatzbeteiligung|Minuten|DSGVO|Deutsches Hosting|Kreditkarten|Lastschrift|Abonnenten|Unbegrenzt|Bis \d+)\b|\bfür\b/;

for (const path of ENGLISH_PAGES) {
  test(`${path}: English page renders no German strings`, () => {
    const html = render(path);
    const main = textOf(html.slice(html.indexOf('id="main-content"'), html.indexOf('<footer')));
    const hit = main.match(GERMAN_TELLS);
    assert.equal(hit, null, `${path} shows German text: "${hit?.[0]}"`);
  });

  test(`${path}: no withheld claims and no link to the empty docs site`, () => {
    const html = render(path);
    const main = html.slice(html.indexOf('id="main-content"'), html.indexOf('<footer'));
    const text = textOf(main);
    for (const re of [/ISO[ -]?27001/i, /DSGVO-konform/i, /GDPR[- ]compliant/i]) assert.doesNotMatch(text, re, `${path} contains ${re}`);
    assert.doesNotMatch(main, /docs\.myfundbox\.com/, `${path} links the empty docs site`);
  });
}

test('book-a-demo page passes the shared banned-claim list', () => {
  const text = textOf(render('/book-a-demo'));
  for (const re of BANNED_CLAIMS.filter((r) => !/\(ADD\|CONFIRM\)/.test(r.source))) {
    assert.doesNotMatch(text, re, `/book-a-demo contains ${re}`);
  }
});

test('page byline never shows a reviewer placeholder', () => {
  for (const path of ['/product', '/book-a-demo', '/solutions/saas', '/about']) {
    const html = render(path);
    assert.doesNotMatch(textOf(html), /Reviewed by \[ADD/, `${path} shows a placeholder reviewer`);
  }
});
