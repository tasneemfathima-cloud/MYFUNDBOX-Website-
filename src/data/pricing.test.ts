import test from 'node:test';
import assert from 'node:assert/strict';
import { ANNUAL_DISCOUNT, PLAN_PRICES } from './pricing';
import { render, textOf } from '../pages/claimRules';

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
  // There is no German pricing page (/de/pricing is not registered), so only the English page is checked.
  for (const path of ['/pricing']) {
    // Competitor fees in the savings calculator (Recurly's €249 base, Paddle's €0.50 per transaction) are not MYFUNDBOX prices.
    const text = textOf(render(path)).replace(/\s+/g, ' ').replace(/(Recurly|Paddle) \([^)]*\)/g, '');
    // Yearly billing is the default view: the headline is the price per month, with the yearly total below it.
    assert.match(text, /€166 ?\/ month/, `${path} lacks the Professional per-month price`);
    assert.match(text, /€333 ?\/ month/, `${path} lacks the Advanced per-month price`);
    assert.doesNotMatch(text, /€[13],990 ?\/ year/, `${path} shows a yearly headline price`);
    assert.match(text, /1,990|1\.990/,`${path} lacks the Professional yearly price`);
    assert.match(text, /3,990|3\.990/, `${path} lacks the Advanced yearly price`);
    assert.match(text, /Save 20%|20 % sparen/);
    assert.doesNotMatch(text, /€\d[\d,]*\.\d{2}\b/, `${path} shows a price with cents`);
    assert.doesNotMatch(text, /\b(199|249|399|499) ?€|€ ?(199|249|399|499)\b|2 Monate gratis|2 months free/, `${path} shows an old price`);
  }
});
