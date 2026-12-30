# Inventory API Testing & Automation

A QA portfolio project focused on REST API testing, test automation and defect management using a fictional, local inventory API.

## Tools and technologies

- Postman and JavaScript assertions
- Playwright API testing with JavaScript
- Node.js, npm, Git and GitHub
- GitHub Actions (continuous integration)

## Test coverage and results

- CRUD operations and HTTP status codes
- Response data and error message validation
- Positive, negative and boundary-value testing
- Data-driven tests for invalid prices
- Data integrity after rejected updates
- Defect reporting, retesting and automated regression testing

| Suite | Latest local results |
| --- | --- |
| Postman | 8 requests, 24/24 assertions passed |
| Playwright | 7/7 automated test cases passed |

See [test scenarios](docs/test-cases.csv) and the [API contract](docs/api-contract.md). The Postman figure counts named assertions, not individual test cases.

## Defect management: BUG-001

An intentionally seeded validation defect allowed negative stock values through PATCH /products/:id. It was reproduced, documented, corrected and retested.

- The earlier Postman run had 19/20 passing assertions; after the fix, all 20 passed.
- The expanded collection subsequently passed all 24 assertions.
- A Playwright regression test checks HTTP 400, the error message and preservation of the original stock.

[Bug report](docs/BUG-001.md) | [Failure evidence](docs/evidence/BUG-001-request.png) | [Regression evidence](docs/evidence/BUG-001-retest.png)

## Run locally

Requirements: Node.js 20 or later (Node.js 24 recommended) and npm.

### Playwright

1. Install dependencies: `npm ci`
2. Run the suite: `npx playwright test`
3. View the HTML report: `npx playwright show-report`

Playwright starts and stops the local API automatically. Stop any manually running API first to avoid a port conflict.

### Postman

1. Start the API: `npm start`
2. Import [the QA collection](postman/inventory-api.postman_collection.json) in Postman.
3. Run the collection in its saved order. The creation request sets the product ID used in subsequent requests.
4. Stop the API with Ctrl+C when finished. Restarting restores the fictional dataset.

### GitHub Actions

The [workflow](.github/workflows/api-tests.yml) is configured to install dependencies and run the Playwright suite on pushes, pull requests and manual triggers. It uploads the HTML report as an artifact.

## Project background

The initial mock API and learning scaffold were developed with AI assistance. I extended the project through hands-on test execution, test scripting, defect reporting, retesting and regression testing, with AI guidance. The API is a local practice target, not a production service.
