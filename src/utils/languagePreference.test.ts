import assert from 'node:assert/strict';
import { test } from 'node:test';
import { germanVersionOf, parseSavedLanguage, prefersGerman } from './languagePreference';

test('only visitors whose first browser language is German count as German', () => {
  assert.equal(prefersGerman(['de-DE', 'de', 'en']), true);
  assert.equal(prefersGerman(['de']), true);
  assert.equal(prefersGerman(['de-AT']), true);
  assert.equal(prefersGerman(['en-US', 'de']), false);
  assert.equal(prefersGerman(['den']), false);
  assert.equal(prefersGerman([]), false);
});

test('the German version is offered only where one exists', () => {
  assert.equal(germanVersionOf('/'), '/de');
  assert.equal(germanVersionOf('/pricing'), '/de/pricing');
  assert.equal(germanVersionOf('/pricing/'), '/de/pricing');
  assert.equal(germanVersionOf('/about'), null);
  assert.equal(germanVersionOf('/no-such-page'), null);
  assert.equal(germanVersionOf('/de/pricing'), null);
});

test('unknown saved values are ignored', () => {
  assert.equal(parseSavedLanguage('de'), 'de');
  assert.equal(parseSavedLanguage('en'), 'en');
  assert.equal(parseSavedLanguage('fr'), null);
  assert.equal(parseSavedLanguage(null), null);
});
