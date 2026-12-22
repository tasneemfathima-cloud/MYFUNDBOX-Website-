import test from 'node:test';
import assert from 'node:assert/strict';
import { CONFIRMED_INTEGRATIONS, LIVE_INTEGRATION_PATHS, LIVE_INTEGRATION_SLUGS, LIVE_SITE_ORIGIN } from './liveSite';
import { pageExists } from './pagesRegistry';
import { resolveRedirect } from './redirects';
import { FOOTER_COLUMNS, NAV_MENUS } from './siteConfig';

const all = () => true;

test('the live integration inventory is complete and unique (index + 34 pages, EN and DE)', () => {
  assert.equal(LIVE_INTEGRATION_SLUGS.length, 34);
  assert.equal(new Set(LIVE_INTEGRATION_SLUGS).size, 34);
  assert.equal(LIVE_INTEGRATION_PATHS.length, 2 + 34 * 2);
  assert.ok(LIVE_INTEGRATION_PATHS.includes('/integrations/Checkout'), 'capital-C slug must be kept as published');
});

test('no redirect touches any live /integrations/<slug> page, even once every target page exists', () => {
  for (const path of LIVE_INTEGRATION_PATHS) {
    if (path === '/integrations' || path === '/de/integrations') continue;
    assert.equal(resolveRedirect(path, all), null, `${path} would be redirected`);
  }
});

test('the /integrations index is not redirected with the current page registry', () => {
  // /integrations is a real page since 2026-12-22 (the old → /integrations/payments mapping was removed).
  assert.equal(resolveRedirect('/integrations', pageExists), null);
  assert.equal(resolveRedirect('/de/integrations', pageExists), null);
});

/** Live URLs deliberately rebuilt here at the same path (2026-12-22: the live versions return 404). */
const REBUILT_HERE = new Set(['/integrations', '/de/integrations', '/integrations/avalara', '/de/integrations/avalara']);

test('only the deliberately rebuilt live integration URLs are defined in this repo', () => {
  for (const path of LIVE_INTEGRATION_PATHS) {
    assert.equal(pageExists(path), REBUILT_HERE.has(path), `${path}: unexpected page status`);
  }
});

test('every integration link in the nav and footer is a built hub page or an existing live integration page', () => {
  const live = new Set(LIVE_INTEGRATION_PATHS.map((p) => LIVE_SITE_ORIGIN + p));
  const menu = NAV_MENUS.find((m) => m.key === 'integrations');
  assert.ok(menu, 'integrations menu exists');
  const hubs = menu.items.filter((i) => i.href.startsWith('/'));
  assert.deepEqual(
    hubs.map((h) => h.href),
    ['/integrations/payment-gateways', '/integrations/accounting', '/integrations/crm', '/integrations/cloud', '/integrations/avalara', '/integrations']
  );
  const links = [...menu.items, ...(FOOTER_COLUMNS.find((c) => c.key === 'integrations')?.links ?? [])];
  for (const l of links) {
    if (l.href.startsWith('/')) {
      assert.ok(pageExists(l.href) && pageExists(`/de${l.href}`), `${l.label} → ${l.href} (and /de twin) must be a built page`);
      continue;
    }
    assert.ok(live.has(l.href), `${l.label} → ${l.href} is not a live integration URL`);
    if (l.deHref) assert.ok(live.has(l.deHref), `${l.label} (de) → ${l.deHref} is not a live integration URL`);
  }
});

test('new hub pages do not collide with live integration slugs (case-insensitive)', () => {
  const slugs = new Set(LIVE_INTEGRATION_SLUGS.map((s) => s.toLowerCase()));
  for (const hub of ['payment-gateways', 'accounting', 'cloud']) assert.ok(!slugs.has(hub), hub);
  assert.ok(CONFIRMED_INTEGRATIONS.length > 0);
});
