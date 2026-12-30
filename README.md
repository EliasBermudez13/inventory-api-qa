
# Inventory API Testing & Automation

A QA portfolio project focused on REST API testing,
test automation and defect management.

## Tools and Technologies

- Postman
- Playwright
- JavaScript
- Node.js
- Git

## Test Coverage

- CRUD operations
- HTTP status codes and response validation
- Positive and negative testing
- Boundary value analysis
- Data-driven testing
- Data integrity validation
- Automated regression testing

## Defect Management

An intentionally seeded validation defect allowed negative
stock values through the PATCH endpoint.

The defect was reproduced, documented, corrected and retested.

- Before the fix: 19/20 Postman assertions passed.
- After the fix: 20/20 Postman assertions passed.
- Playwright: 7 automated test cases passed.

Bug reports and supporting evidence are available in `docs/`.

## Running the Automated Tests

Requirements: Node.js and npm.

1. Install dependencies: `npm ci`
2. Execute the tests: `npx playwright test`
3. View the report: `npx playwright show-report`

Playwright automatically starts and stops the local API.

## Project Background

The initial mock API and learning scaffold were developed
with AI assistance. The project was extended through hands-on
test execution, test scripting, defect reporting, retesting
and regression testing.
