import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeTab, publicPromotionMarkup } from './showcase.mjs';

test('a listing with no promotion has no promotion markup', () => {
  assert.equal(publicPromotionMarkup(null), '');
});

test('a synthetic offer passes through the presenter and renderer', () => {
  assert.equal(publicPromotionMarkup({ label: 'Demo offer' }), 'Demo offer');
});

test('admin tabs use the registered ID, label and component', () => {
  assert.deepEqual(makeTab('showings'), {
    type: 'tab', id: 'showings', name: 'Showings', component: 'ShowingsPanel',
    enableClose: true, enableFloat: false, config: { panelId: 'showings' }
  });
});
