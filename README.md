# Cypress + TypeScript Framework

Simple, traditional framework: Page Object Model, Mocha (built into Cypress), Mochawesome HTML report, and a reusable API layer.

## Setup
```bash
npm install
```

## Run
```bash
npm run cy:open       # interactive runner
npm test              # all specs, headless
npm run test:ui       # UI specs only
npm run test:api      # API specs only
npm run test:report   # clean old report + run all
```
HTML report: `cypress/reports/index.html`

## Structure
```
cypress/
  api/        BaseApi (common request logic) + PostApi (endpoints)
  pages/      BasePage + page objects (locators + actions)
  e2e/ui/     UI specs
  e2e/api/    API specs
  fixtures/   Test data (json)
  support/    commands.ts, e2e.ts (reporter register)
  types/      Shared interfaces
cypress.config.ts   baseUrl, env.apiUrl, reporter config
```

## How to add things
- New page: extend `BasePage`, keep locators private, expose actions.
- New API: extend `BaseApi`, add one method per endpoint. Specs only call these methods.
- New environment: change `baseUrl` / `env.apiUrl` in config or pass `--env apiUrl=...`.

Demo apps: https://www.saucedemo.com (UI) and https://jsonplaceholder.typicode.com (API).
