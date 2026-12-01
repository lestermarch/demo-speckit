import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  createOfficesRepository,
  loadOfficesRepository,
} from '../../src/repositories/offices.js';

const dataPath = fileURLToPath(
  new URL('../../data/offices.json', import.meta.url),
);
const seed = JSON.parse(readFileSync(dataPath, 'utf8'));

test('loads and validates the fictional seed data', () => {
  const repository = loadOfficesRepository(dataPath);

  assert.equal(repository.getAll().length, 6);
  assert.equal(repository.findBySlug('almond-street-office').town, 'Leeds');
});

test('rejects duplicate slugs', () => {
  const records = structuredClone(seed);
  records[1].slug = records[0].slug;

  assert.throws(() => createOfficesRepository(records), /duplicate slug/);
});

test('rejects duplicate office names ignoring case', () => {
  const records = structuredClone(seed);
  records[1].name = records[0].name.toLowerCase();

  assert.throws(() => createOfficesRepository(records), /duplicate name/);
});

test('rejects invalid ISO dates', () => {
  const records = structuredClone(seed);
  records[0].lastChecked = '2026-02-30';

  assert.throws(() => createOfficesRepository(records), /real ISO/);
});

test('rejects too few records and too few distinct towns', () => {
  assert.throws(() => createOfficesRepository(seed.slice(0, 5)), /at least 6/);

  const records = structuredClone(seed).map((office) => ({
    ...office,
    town: 'Leeds',
  }));
  assert.throws(() => createOfficesRepository(records), /at least 4 distinct/);
});

test('rejects invalid town values and empty biscuit lists', () => {
  const invalidTown = structuredClone(seed);
  invalidTown[0].town = 'Leeds1';
  assert.throws(() => createOfficesRepository(invalidTown), /invalid town/);

  const noBiscuits = structuredClone(seed);
  noBiscuits[0].biscuits = [];
  assert.throws(() => createOfficesRepository(noBiscuits), /biscuit name/);
});

test('reports unreadable seed data without exposing a stack trace', () => {
  assert.throws(
    () => loadOfficesRepository('missing-offices.json'),
    /Unable to load fictional office data/,
  );
});
