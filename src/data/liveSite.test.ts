import test from 'node:test';
import assert from 'node:assert/strict';
import { CONFIRMED_INTEGRATIONS, LIVE_INTEGRATION_PATHS, LIVE_INTEGRATION_SLUGS } from './liveSite';
import { pageExists } from './pagesRegistry';
import { resolveRedirect } from './redirects';
import { FOOTER_COLUMNS, NAV_MENUS } from './siteConfig';


test('the live integration inventory is complete and unique (index + 34 pages, EN and DE)', () => {
  assert.equal(LIVE_INTEGRATION_SLUGS.length, 34);
  assert.equal(new Set(LIVE_INTEGRATION_SLUGS).size, 34);
  assert.equal(LIVE_INTEGRATION_PATHS.length, 2 + 34 * 2);
  assert.ok(LIVE_INTEGRATION_PATHS.includes('/integrations/Checkout'), 'capital-C slug must be kept as published');
});

test('every old /integrations/<slug> URL is a built page or 301s to the page that covers it (EN and DE)', () => {
  for (const path of LIVE_INTEGRATION_PATHS) {
    if (pageExists(path)) continue;
    const to = resolveRedirect(path, pageExists);
    assert.ok(to && pageExists(to), `${path} neither exists nor redirects to a built page`);
    if (path.startsWith('/de/')) assert.ok(to!.startsWith('/de/'), `${path} should stay on the German site, got ${to}`);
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

test('every integration link in the nav and footer points to a built page on this site (EN and DE)', () => {
  const menu = NAV_MENUS.find((m) => m.key === 'integrations');
  assert.ok(menu, 'integrations menu exists');
  const links = [...menu.items, ...(FOOTER_COLUMNS.find((c) => c.key === 'integrations')?.links ?? [])];
  for (const l of links) {
    assert.ok(l.href.startsWith('/'), `${l.label} → ${l.href} should be an internal link`);
    const path = l.href.split('#')[0];
    assert.ok(pageExists(path) && pageExists(`/de${path}`), `${l.label} → ${path} (and /de twin) must be a built page`);
  }
});

test('new hub pages do not collide with live integration slugs (case-insensitive)', () => {
  const slugs = new Set(LIVE_INTEGRATION_SLUGS.map((s) => s.toLowerCase()));
  for (const hub of ['payment-gateways', 'accounting', 'cloud']) assert.ok(!slugs.has(hub), hub);
  assert.ok(CONFIRMED_INTEGRATIONS.length > 0);
});
