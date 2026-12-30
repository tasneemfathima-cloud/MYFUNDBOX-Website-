import test from 'node:test';
import assert from 'node:assert/strict';
import { render, textOf, BANNED_CLAIMS } from './claimRules';
import { resolvePageByPath } from '../data/pagesRegistry';
import { SITE_CONFIG } from '../data/siteConfig';

/* Contact page rebuild (2026-12-28): demo, email and chat, the company address, no form. */

const mainOf = (path: string) => {
  const html = render(path);
  return html.slice(html.indexOf('id="main-content"'), html.indexOf('<footer'));
};

for (const path of ['/contact', '/de/contact']) {
  test(`${path}: offers demo, email and chat, plus the address and imprint`, () => {
    const main = mainOf(path);
    assert.equal((main.match(/<h1[\s>]/g) ?? []).length, 1);
    assert.ok(main.includes(path.startsWith('/de/') ? 'href="/de/book-a-demo"' : 'href="/book-a-demo"'));
    assert.ok(main.includes(`href="mailto:${SITE_CONFIG.contactEmail}"`));
    assert.match(main, /<button[^>]*>(Open chat|Chat öffnen)<\/button>/);
    assert.ok(textOf(main).includes('38440'));
    assert.ok(main.includes(path.startsWith('/de/') ? 'href="/de/imprint"' : 'href="/imprint"'));
    assert.doesNotMatch(main, /<form|<input/, 'no contact form');
  });

  test(`${path}: no unverified claims and no third-party chat script before a click`, () => {
    const text = textOf(mainOf(path));
    for (const re of BANNED_CLAIMS) assert.doesNotMatch(text, re, `${path} contains ${re}`);
    assert.doesNotMatch(render(path), /api\.anychat\.one/);
  });
}

test('/de/contact is a German page linked from the German homepage', () => {
  assert.equal(resolvePageByPath('/de/contact')?.locale, 'de');
  const text = textOf(mainOf('/de/contact'));
  assert.doesNotMatch(text, /\b(Book|Email us|Chat with|Frequently|Imprint|Germany)\b/);
  assert.ok(render('/de').includes('href="/de/contact"'));
});

test('/de/book-a-demo is a German page with the booking link and no withheld claims', () => {
  assert.equal(resolvePageByPath('/de/book-a-demo')?.locale, 'de');
  const main = mainOf('/de/book-a-demo');
  const text = textOf(main);
  assert.equal((main.match(/<h1[\s>]/g) ?? []).length, 1);
  assert.ok(main.includes('Termin auswählen'), 'uses the demo page, not the contact page');
  assert.ok(main.includes(SITE_CONFIG.demoBookingUrl.replace(/&/g, '&amp;')));
  assert.doesNotMatch(text, /\b(Book|Pick|Choose|Review|Updated|Home|your|with|screen)\b/);
  for (const re of [...BANNED_CLAIMS, /DSGVO-konform/i]) assert.doesNotMatch(text, re, `/de/book-a-demo contains ${re}`);
  assert.ok(render('/de').includes('href="/de/book-a-demo"'));
});
