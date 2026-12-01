import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDate } from '../../src/services/dates.js';

test('formats illustrative ISO dates in readable British English', () => {
  assert.equal(formatDate('2026-01-15'), '15 January 2026');
});
