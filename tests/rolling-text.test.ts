import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getRollingCells } from '../src/black-water/rolling-text.ts';

test('only changed positions roll when a counter advances', () => {
  const cells = getRollingCells('01:59', '02:00');
  assert.deepEqual(
    cells.filter(({ from, to }) => from !== to),
    [
      { from: '1', to: '2' },
      { from: '5', to: '0' },
      { from: '9', to: '0' },
    ],
  );
});

test('added and removed positions have one empty side', () => {
  assert.deepEqual(getRollingCells('A', 'A B'), [
    { from: 'A', to: 'A' },
    { from: '', to: ' ' },
    { from: '', to: 'B' },
  ]);
  assert.deepEqual(getRollingCells('Я', ''), [{ from: 'Я', to: '' }]);
  assert.deepEqual(getRollingCells('', ''), []);
});

test('combining accents and joined emoji stay in a single position', () => {
  assert.deepEqual(getRollingCells('е\u0301👩‍🚀', 'ё🌙'), [
    { from: 'е\u0301', to: 'ё' },
    { from: '👩‍🚀', to: '🌙' },
  ]);
});
