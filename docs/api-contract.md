# Inventory API — contract

Base URL for manual testing: `http://127.0.0.1:3000`. All records are fictional and stored in memory. Restarting resets the dataset. The Node.js starter tests start a fresh API instance on an available local port before each test. Playwright starts one local API for its suite on port 3000.

| Method | Endpoint | Expected result |
| --- | --- | --- |
| GET | /health | 200, status ok |
| GET | /products | 200, paginated list with items, total, limit, offset |
| GET | /products/:id | 200 product; 404 if unknown |
| POST | /products | 201 new product; 400 for invalid input |
| PATCH | /products/:id | 200 updated product; 400 invalid input; 404 unknown ID |
| DELETE | /products/:id | 204 with empty response; 404 unknown ID |

## Data and validation

- id: generated string; cannot be supplied or changed by clients.
- name: non-empty string, maximum 80 characters; trim outer whitespace.
- category: electronics, stationery or home.
- price: finite number greater than zero.
- stock: integer, minimum 0.
- POST requires all four writable fields. PATCH accepts one or more writable fields; omitted fields stay unchanged.
- Unknown fields, malformed JSON and invalid values return HTTP 400 with an error field. Rejected updates must not change stored data.
- GET supports optional category and inStock (true/false), limit (1 to 100, default 10), and offset (non-negative integer, default 0).
- Filters apply before pagination. total counts matching products before pagination.

## Initial dataset

| id | name | category | price | stock |
| --- | --- | --- | ---: | ---: |
| 1 | Keyboard | electronics | 40 | 12 |
| 2 | Mouse | electronics | 25 | 8 |
| 3 | Notebook | stationery | 5 | 0 |

Example create request:
```json
{"name":"Desk lamp","category":"home","price":30,"stock":5}
```

This is a local practice API, not a production inventory system. Authentication, real customer data and production security are out of scope. An intentionally seeded negative-stock validation defect was discovered and corrected; see [BUG-001](BUG-001.md).
