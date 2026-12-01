import test from 'node:test';
import assert from 'node:assert/strict';
import { validateTownQuery } from '../../src/services/search.js';

test('rejects missing, non-string and repeated values', () => {
  for (const value of [undefined, null, ['Leeds', 'Cardiff'], { name: 'Leeds' }]) {
    assert.equal(validateTownQuery(value).valid, false);
  }
});

test('rejects blank and whitespace-only values', () => {
  assert.equal(validateTownQuery('').valid, false);
  assert.equal(validateTownQuery('  \t ').valid, false);
});

test('accepts letters, spaces, apostrophes, hyphens, periods and accents', () => {
  for (const value of ["St John's", 'Newcastle-upon-Tyne', 'St. Ives', 'Café']) {
    assert.equal(validateTownQuery(value).valid, true, value);
  }
});

test('accepts 100 code points and rejects 101 after trimming', () => {
  assert.equal(validateTownQuery(` ${'a'.repeat(100)} `).valid, true);
  assert.equal(validateTownQuery('a'.repeat(101)).valid, false);
});

test('rejects disallowed characters and safely retains short values', () => {
  const result = validateTownQuery('<script>alert(1)</script>');

  assert.equal(result.valid, false);
  assert.equal(result.retainedValue, '<script>alert(1)</script>');
});

test('clears values containing control characters and over-limit values', () => {
  assert.equal(validateTownQuery('Leeds\u0000').retainedValue, '');
  assert.equal(validateTownQuery('x'.repeat(101)).retainedValue, '');
});

test('normalizes valid values to Unicode NFC', () => {
  assert.equal(validateTownQuery('Cafe\u0301').value, 'Café');
});
