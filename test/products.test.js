// AI-assisted starter examples. Extend with independently authored tests.
import { beforeEach, afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/server.js';

let server, baseUrl;
beforeEach(async () => {
  server = createApp();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  baseUrl = 'http://127.0.0.1:' + server.address().port;
});
afterEach(async () => {
  await new Promise(resolve => server.close(resolve));
});

const request = (path, method = 'GET', body) => fetch(baseUrl + path, {
  method,
  ...(body === undefined ? {} : {
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(body)
  })
});

test('GET /products returns a product list', async () => {
  const response = await request('/products');
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.ok(Array.isArray(result.items));
  assert.equal(result.total, 3);
});

test('POST /products creates a valid product', async () => {
  const input = {name: 'Desk lamp', category: 'home', price: 30, stock: 5};
  const response = await request('/products', 'POST', input);
  assert.equal(response.status, 201);
  const product = await response.json();
  assert.equal(typeof product.id, 'string');
  const stored = await request('/products/' + product.id);
  assert.equal(stored.status, 200);
  assert.deepEqual(await stored.json(), {id: product.id, ...input});
});

test('GET /products/:id returns 404 for missing product', async () => {
  const response = await request('/products/999');
  assert.equal(response.status, 404);
  const body = await response.json();
  assert.equal(body.error, 'Product not found');
});

// Your next tests: PATCH, DELETE, stock boundaries, malformed JSON,
// filtering, pagination, and persistence after a rejected update.
