# Inventory API QA — practice starter

AI-assisted learning scaffold for REST API testing and JavaScript automation. This is not an independently completed portfolio project: the target API, starter tests and templates were provided as learning material. Review the contract, run the tests locally, write your own test scenarios and document your contributions before publishing.

## Start

Requires Node.js 18+ and no external npm packages. On Windows PowerShell:

```powershell
npm.cmd start
```

Open http://127.0.0.1:3000/products or import the starter collection in Postman. The process stays running until Ctrl+C. Open a second terminal for automation.

```powershell
npm.cmd test
```

## Learning route

1. Read the [API contract](docs/api-contract.md); execute GET in Postman, inspect headers, JSON keys and types.
2. Import [the starter Postman collection](postman/inventory-starter.postman_collection.json), add requests for POST, PATCH and DELETE, and script assertions.
3. Design negative and boundary tests. Look for inconsistent validation between create and update.
4. Read [the starter automated tests](test/products.test.js) and independently add tests for updates, deletion, invalid values and filtering. Each automated example receives isolated data.
5. Record actual results, evidence and defect reports. Add automated CI once the suite is ready; do not claim the seeded defect was fixed or hide a failing test.
6. Publish only after documenting your own contributions.

The assistant validated the starter examples: 3 passing automated checks. This does not establish that the API meets the full contract; additional tests are the learner's task.
