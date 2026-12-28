import test from 'node:test';
import assert from 'node:assert/strict';
import { ANNUAL_DISCOUNT, PLAN_PRICES } from './pricing';
import { BANNED_CLAIMS, render, textOf } from '../pages/claimRules';
import { resolvePageByPath } from './pagesRegistry';

test('yearly plans are €1,990 and €3,990, 20% off monthly billing, in whole euros', () => {
  assert.equal(ANNUAL_DISCOUNT, 0.2);
  assert.equal(PLAN_PRICES.professional.yearly, 1990);
  assert.equal(PLAN_PRICES.advanced.yearly, 3990);
  assert.equal(PLAN_PRICES.professional.monthly, 207);
  assert.equal(PLAN_PRICES.advanced.monthly, 416);
  assert.equal(PLAN_PRICES.professional.yearlyPerMonth, 166);
  assert.equal(PLAN_PRICES.advanced.yearlyPerMonth, 333);
  for (const p of [PLAN_PRICES.professional, PLAN_PRICES.advanced]) {
    const discount = 1 - p.yearly / (p.monthly * 12);
    assert.equal(Math.round(discount * 100), 20, `discount is ${discount}`);
    for (const v of Object.values(p)) assert.ok(Number.isInteger(v), `${v} is not a whole euro amount`);
  }
});

test('pricing page shows the yearly prices and no old prices', () => {
  for (const path of ['/pricing', '/de/pricing']) {
    // Competitor fees in the savings calculator (Recurly's €249 base, Paddle's €0.50 per transaction) are not MYFUNDBOX prices.
    const text = textOf(render(path)).replace(/\s+/g, ' ').replace(/(Recurly|Paddle) \([^)]*\)/g, '');
    // Yearly billing is the default view: the headline is the price per month, with the yearly total below it.
    assert.match(text, /€166 ?\/ month|166\s€ ?\/ Monat/, `${path} lacks the Professional per-month price`);
    assert.match(text, /€333 ?\/ month|333\s€ ?\/ Monat/, `${path} lacks the Advanced per-month price`);
    assert.doesNotMatch(text, /€[13],990 ?\/ year|[13]\.990\s€ ?\/ Jahr/, `${path} shows a yearly headline price`);
    assert.match(text, /1,990|1\.990/,`${path} lacks the Professional yearly price`);
    assert.match(text, /3,990|3\.990/, `${path} lacks the Advanced yearly price`);
    // Yearly plans run to the end of the paid year, so only monthly plans may be called cancellable at any time.
    assert.doesNotMatch(text, /Cancel anytime/i, `${path} promises cancellation at any time for every plan`);
    assert.match(text, /Save 20%|20 % sparen/);
    assert.equal((text.match(/\/ month incl\. VAT|\/ Monat inkl\. USt\./g) ?? []).length, 2, `${path} must show VAT next to both paid prices`);
    assert.doesNotMatch(text, /€\d[\d,]*\.\d{2}\b/, `${path} shows a price with cents`);
    assert.doesNotMatch(text, /\b(199|249|399|499) ?€|€ ?(199|249|399|499)\b|2 Monate gratis|2 months free/, `${path} shows an old price`);
  }
});

test('/de/pricing is a German page with no English left over and no withheld claims', () => {
  assert.equal(resolvePageByPath('/de/pricing')?.locale, 'de');
  const html = render('/de/pricing');
  const main = html.slice(html.indexOf('id="main-content"'), html.indexOf('<footer'));
  const text = textOf(main);
  const english = text.match(/\b(month|year|mo|tier|up to|subscribers|billed|billing (?!\()|revenue|and|with|your|questions|Unlimited|Priority|Pay Links|Included)\b/);
  assert.equal(english, null, `English left over: "${english?.[0]}"`);
  assert.doesNotMatch(text, /€\d/, 'German prices put the symbol after the number');
  for (const re of [...BANNED_CLAIMS, /DSGVO-konform/i]) assert.doesNotMatch(text, re, `/de/pricing contains ${re}`);
  assert.ok(render('/de').includes('href="/de/pricing"'));
});

test('every row of the English comparison table is still translated', () => {
  const html = render('/pricing');
  const table = textOf(html.slice(html.indexOf('<table'), html.indexOf('</table>')));
  for (const label of ['Revenue share', 'Recurring billing intervals', 'Free trials and coupon codes', 'Add-on products', 'Several gateways side by side', 'Hosted Checkout & Pay Links', 'Checkout on your own domain', 'Smart Dunning & Retries', 'Customer self-service portal', 'Automatic EU VAT checks', 'sevDesk and Lexware integration', 'QuickBooks and Xero sync', 'Priority', 'Dedicated, with SLA']) {
    assert.ok(table.includes(label), `missing "${label}"`);
  }
});
