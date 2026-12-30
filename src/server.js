// AI-assisted local test target. Fictional inventory; do not deploy publicly.
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

const initial = [
  { id: '1', name: 'Keyboard', category: 'electronics', price: 40, stock: 12 },
  { id: '2', name: 'Mouse', category: 'electronics', price: 25, stock: 8 },
  { id: '3', name: 'Notebook', category: 'stationery', price: 5, stock: 0 }
];
const categories = ['electronics', 'stationery', 'home'];
function validate(value, partial = false) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return 'Expected an object';
  const keys = ['name', 'category', 'price', 'stock'];
  if (Object.keys(value).some(k => !keys.includes(k))) return 'Unknown field';
  if (partial && Object.keys(value).length === 0) return 'Empty update';
  for (const k of partial ? Object.keys(value) : keys) {
    if (k === 'name' && (typeof value.name !== 'string' || !value.name.trim() || value.name.length > 80)) return 'Invalid name';
    if (k === 'category' && !categories.includes(value.category)) return 'Invalid category';
    if (k === 'price' && (!Number.isFinite(value.price) || value.price <= 0)) return 'Invalid price';
    if (k === 'stock' && (!Number.isInteger(value.stock) || value.stock < 0)) return 'Invalid stock';
  }
  return null;
}
async function readJson(req) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  return JSON.parse(raw);
}

export function createApp() {
  const products = new Map(initial.map(p => [p.id, {...p}]));
  let next = 4;
  return createServer(async (req, res) => {
    const send = (status, data) => {
      res.writeHead(status, {'Content-Type': 'application/json'});
      res.end(status === 204 ? undefined : JSON.stringify(data));
    };
    const error = (status, message) => send(status, { error: message });
    const url = new URL(req.url, 'http://localhost');
    const method = req.method;
    if (url.pathname === '/health' && method === 'GET') return send(200, {status: 'ok'});
    if (url.pathname === '/products' && method === 'GET') {
      let list = [...products.values()];
      const cat = url.searchParams.get('category');
      const stock = url.searchParams.get('inStock');
      const limit = Number(url.searchParams.get('limit') ?? 10);
      const offset = Number(url.searchParams.get('offset') ?? 0);
      if ((cat !== null && !categories.includes(cat)) ||
          (stock !== null && !['true','false'].includes(stock)) ||
          !Number.isInteger(limit) || limit < 1 || limit > 100 ||
          !Number.isInteger(offset) || offset < 0) return error(400, 'Invalid query');
      if (cat !== null) list = list.filter(p => p.category === cat);
      if (stock !== null) list = list.filter(p => (p.stock > 0) === (stock === 'true'));
      return send(200, {items: list.slice(offset, offset + limit), total: list.length, limit, offset});
    }
    if (url.pathname === '/products' && method === 'POST') {
      let body;
      try { body = await readJson(req); } catch { return error(400, 'Invalid JSON'); }
      const issue = validate(body);
      if (issue) return error(400, issue);
      const item = {id: String(next++), ...body, name: body.name.trim()};
      products.set(item.id, item);
      return send(201, item);
    }
    const match = url.pathname.match(/^\/products\/([^/]+)$/);
    if (match && ['GET','PATCH','DELETE'].includes(method)) {
      const item = products.get(match[1]);
      if (!item) return error(404, 'Product not found');
      if (method === 'GET') return send(200, item);
      if (method === 'DELETE') { products.delete(item.id); return send(204); }
      let body;
      try { body = await readJson(req); } catch { return error(400, 'Invalid JSON'); }
      const issue = validate(body, true);
      if (issue) return error(400, issue);
      // Seeded validation defect in the practice target: review the requirements.
      const updated = {...item, ...body};
      if (typeof body.name === 'string') updated.name = body.name.trim();
      products.set(item.id, updated);
      return send(200, updated);
    }
    return error(404, 'Not found');
  });
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  createApp().listen(3000, '127.0.0.1', () => console.log('Inventory API running at http://127.0.0.1:3000'));
}
