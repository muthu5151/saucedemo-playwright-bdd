# Sauce Demo – Playwright + TypeScript + Cucumber (BDD)

## Structure
```
features/          Gherkin feature files (login, products, cart, checkout, e2e)
src/pages/         Page Objects (BasePage, Login, Inventory, Cart, Checkout)
src/steps/         Step definitions
src/support/       Cucumber World + Hooks (browser lifecycle, failure screenshots)
src/config/        Env config (.env)
src/utils/         Test data, report generator, runner
reports/           JSON, native HTML and rich HTML report (generated)
cucumber.js        Cucumber profile
```

## Setup
```
npm install
npx playwright install
```

## Run
```
npm test                       # all scenarios
npm run test:smoke             # @smoke only
npm run test:e2e               # @e2e only
npm run test:headed            # watch the browser
npm run test:report            # clean + run + generate HTML report (also on failures)
npm run report                 # regenerate HTML report from last run
npx cucumber-js --tags "@login and not @negative"
```
Open `reports/html-report/index.html` after a run.

## Config (.env)
`BASE_URL`, `BROWSER` (chromium|firefox|webkit), `HEADLESS` (true|false), `SLOWMO`.
