import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { loadOfficesRepository } from '../../src/repositories/offices.js';

const app = createApp({
  repository: loadOfficesRepository(),
  logger: { error() {} },
});

test('blank and whitespace-only input returns linked summary and inline error', async () => {
  for (const value of ['', '   ']) {
    const response = await request(app)
      .get('/offices')
      .query({ town: value })
      .expect(400);

    assert.match(response.text, /<title>Error:/);
    assert.match(response.text, /There is a problem/);
    assert.match(response.text, /href="#town"/);
    assert.match(response.text, /id="town-error"/);
    assert.match(response.text, /aria-describedby="town-hint town-error"/);
    assert.match(response.text, /autofocus/);
    assert.match(response.text, /Fictional demonstration/);
    assert.equal((response.text.match(/<h1\b/g) ?? []).length, 1);
  }
});

test('disallowed input is rejected and short input remains safely visible', async () => {
  const response = await request(app)
    .get('/offices')
    .query({ town: 'Leeds123' })
    .expect(400);

  assert.match(response.text, /Enter a town or city using letters/);
  assert.match(response.text, /value="Leeds123"/);
});

test('repeated query values are invalid rather than choosing one', async () => {
  const response = await request(app)
    .get('/offices?town=Leeds&town=Cardiff')
    .expect(400);

  assert.match(response.text, /Enter one town or city name/);
  assert.doesNotMatch(response.text, /value="Leeds"/);
  assert.doesNotMatch(response.text, /value="Cardiff"/);
});

test('over-limit values are rejected and cleared', async () => {
  const value = 'a'.repeat(101);
  const response = await request(app)
    .get('/offices')
    .query({ town: value })
    .expect(400);

  assert.match(response.text, /no more than 100 characters/);
  assert.equal(response.text.includes(`value="${value}"`), false);
});

test('control characters are rejected and cleared', async () => {
  const response = await request(app)
    .get('/offices')
    .query({ town: 'Leeds\u0000' })
    .expect(400);

  assert.match(response.text, /value=""/);
  assert.doesNotMatch(response.text, /Leeds/);
});
