import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { loadOfficesRepository } from '../../src/repositories/offices.js';

const silentLogger = { error() {} };
const repository = loadOfficesRepository();
const app = createApp({ repository, logger: silentLogger });

test('start page explains the demonstration and exposes a labelled search', async () => {
  const response = await request(app).get('/').expect(200);

  assert.match(response.text, /Fictional demonstration/);
  assert.match(response.text, /not an official GOV\.UK service/);
  assert.match(response.text, /<label[^>]*for="town"/);
  assert.match(response.text, /name="town"/);
  assert.match(response.text, /novalidate/);
  assert.match(response.text, /href="\/stylesheets\/application.css"/);
  assert.doesNotMatch(response.text, /https?:\/\//);
  assert.equal((response.text.match(/<h1\b/g) ?? []).length, 1);
  assert.equal(response.headers['referrer-policy'], 'no-referrer');
  assert.doesNotMatch(response.headers['set-cookie'] ?? '', /./);
  assert.match(response.headers['content-security-policy'], /default-src 'self'/);
});

test('local font asset is served by the application', async () => {
  await request(app)
    .get('/fonts/atkinson-hyperlegible-latin-400-normal.woff2')
    .expect(200)
    .expect('Content-Type', /font\/woff2/);
});

test('valid searches show exact matches in alphabetical order with required fields', async () => {
  const response = await request(app).get('/offices?town=Leeds').expect(200);

  const almondIndex = response.text.indexOf('Almond Street Office');
  const cocoaIndex = response.text.indexOf('Cocoa Tin Office');
  assert.ok(almondIndex >= 0 && cocoaIndex > almondIndex);
  assert.match(response.text, /Digestives, Bourbon biscuits/);
  assert.match(response.text, /15 January 2026/);
  assert.match(response.text, /href="\/offices\/almond-street-office"/);
  assert.doesNotMatch(response.text, /Custard Cream House/);
  assert.match(response.text, /Fictional demonstration/);
  assert.equal((response.text.match(/<h1\b/g) ?? []).length, 1);
});

test('searching is case-insensitive and ignores surrounding whitespace', async () => {
  const response = await request(app)
    .get('/offices')
    .query({ town: '  lEeDs  ' })
    .expect(200);

  assert.match(response.text, /Almond Street Office/);
  assert.match(response.text, /Cocoa Tin Office/);
});

test('office detail pages contain stable fictional details', async () => {
  const response = await request(app)
    .get('/offices/almond-street-office')
    .expect(200);

  assert.match(response.text, /Almond Street Office/);
  assert.match(response.text, /Leeds/);
  assert.match(response.text, /1 Sample Street, Leeds/);
  assert.match(response.text, /Bourbon biscuits/);
  assert.match(response.text, /15 January 2026/);
  assert.match(response.text, /Search another town or city/);
  assert.match(response.text, /Fictional demonstration/);
  assert.equal((response.text.match(/<h1\b/g) ?? []).length, 1);
});

test('unknown office slugs and routes return accessible 404 pages', async () => {
  for (const path of ['/offices/not-a-real-office', '/unknown-route']) {
    const response = await request(app).get(path).expect(404);
    assert.match(response.text, /Page not found/);
    assert.match(response.text, /Fictional demonstration/);
    assert.match(response.text, /Start a new search/);
    assert.equal((response.text.match(/<h1\b/g) ?? []).length, 1);
  }
});

test('unexpected repository errors return generic 500 content without details', async () => {
  const logs = [];
  const failingApp = createApp({
    repository: {
      getAll() {
        throw new Error('private failure detail');
      },
      findBySlug() {
        throw new Error('private failure detail');
      },
    },
    logger: { error(...args) { logs.push(args); } },
  });
  const response = await request(failingApp)
    .get('/offices?town=Leeds')
    .expect(500);

  assert.match(response.text, /Sorry, there is a problem with the service/);
  assert.match(response.text, /Fictional demonstration/);
  assert.equal((response.text.match(/<h1\b/g) ?? []).length, 1);
  assert.doesNotMatch(response.text, /private failure detail/);
  assert.ok(logs.length > 0);
  assert.doesNotMatch(JSON.stringify(logs), /Leeds|private failure detail/);
});

test('untrusted validation values are rendered as escaped text', async () => {
  const response = await request(app)
    .get('/offices')
    .query({ town: '<img src=x onerror=alert(1)>' })
    .expect(400);

  assert.match(response.text, /&lt;img/);
  assert.doesNotMatch(response.text, /<img src=x onerror=alert\(1\)>/);
  assert.match(response.text, /href="#town"/);
});
