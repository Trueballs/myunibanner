import test from 'node:test';
import assert from 'node:assert/strict';
import { detectLanguage } from '../src/lib/language';

test('Visitors from Norway get Norwegian, the UK gets English', () => {
  assert.equal(detectLanguage({ country: 'NO' }), 'no');
  assert.equal(detectLanguage({ country: 'GB' }), 'en');
  assert.equal(detectLanguage({ country: 'SE' }), 'en');
});

test('A language picked with the switch overrides the country', () => {
  assert.equal(detectLanguage({ cookie: 'en', country: 'NO' }), 'en');
  assert.equal(detectLanguage({ cookie: 'no', country: 'GB' }), 'no');
});

test('Without a country, the browser language decides', () => {
  assert.equal(detectLanguage({ acceptLanguage: 'nb-NO,nb;q=0.9,en;q=0.8' }), 'no');
  assert.equal(detectLanguage({ acceptLanguage: 'en-GB,en;q=0.9' }), 'en');
  assert.equal(detectLanguage({}), 'en');
});
