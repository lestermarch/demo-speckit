import test from 'node:test';
import assert from 'node:assert/strict';
import { searchOffices } from '../../src/services/search.js';

const offices = [
  { slug: 'b', name: 'biscuit office', town: 'Leeds' },
  { slug: 'a', name: 'Almond office', town: 'Leeds' },
  { slug: 'fragment', name: 'Fragment office', town: 'Leeds-on-Sea' },
  { slug: 'accent', name: 'Accent office', town: 'Café' },
];

test('trims and compares complete town names without regard to case', () => {
  const found = searchOffices(offices, '  lEeDs  ');

  assert.deepEqual(
    found.map((office) => office.slug),
    ['a', 'b'],
  );
});

test('does not match fragments of a stored town name', () => {
  assert.deepEqual(searchOffices(offices, 'Leeds'), [
    offices[1],
    offices[0],
  ]);
  assert.deepEqual(searchOffices(offices, 'Leeds-on'), []);
});

test('normalizes canonically equivalent Unicode town names', () => {
  assert.deepEqual(
    searchOffices(offices, 'Cafe\u0301').map((office) => office.slug),
    ['accent'],
  );
});

test('orders equal names deterministically by stable slug', () => {
  const tied = [
    { slug: 'z-office', name: 'Same office', town: 'York' },
    { slug: 'a-office', name: 'same office', town: 'York' },
  ];

  assert.deepEqual(
    searchOffices(tied, 'York').map((office) => office.slug),
    ['a-office', 'z-office'],
  );
});
