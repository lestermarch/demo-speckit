import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { loadOfficesRepository } from '../../src/repositories/offices.js';

const app = createApp({
  repository: loadOfficesRepository(),
  logger: { error() {} },
});

test('valid unmatched locations are repeated with another-search form', async () => {
  const response = await request(app)
    .get('/offices')
    .query({ town: '  Inverness  ' })
    .expect(200);

  assert.match(response.text, /No fictional offices found in Inverness/);
  assert.match(response.text, /There are no matching fictional office entries/);
  assert.match(response.text, /name="town"/);
  assert.doesNotMatch(response.text, /<li class="govuk-!-margin-bottom-6">/);
  assert.match(response.text, /Fictional demonstration/);
  assert.equal((response.text.match(/<h1\b/g) ?? []).length, 1);
});

test('valid fragments of stored town names do not show results', async () => {
  const response = await request(app)
    .get('/offices')
    .query({ town: 'Leed' })
    .expect(200);

  assert.match(response.text, /No fictional offices found in Leed/);
  assert.doesNotMatch(response.text, /Almond Street Office/);
});
