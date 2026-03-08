# Cypress BDD Automation Framework
This project demonstrates a Cypress-based automation framework using Cucumber (BDD) and Page Object Model for UI test automation against WebdriverUniversity scenarios.

## Tech Stack
- Cypress
- JavaScript
- Cucumber / Gherkin
- Page Object Model
- multiple-cucumber-html-reporter

## Framework Features
- BDD feature files written in Gherkin
- Reusable page objects
- Custom Cypress commands
- Smoke and regression tagging
- HTML report generation

## Project Structure
- `cypress/e2e/` - feature files
- `cypress/support/step_definitions/` - Cucumber step definitions
- `cypress/support/page_objects/` - page object classes
- `cypress/support/commands.js` - custom Cypress commands
- `cypress/fixtures/config.json` - environment configuration
- `cypress.config.ts` - Cypress configuration

## Install dependencies
```bash
npm install
```

## Run all feature tests
```bash
npx cypress run --browser chrome --spec "cypress/e2e/*.feature"
```

## Run smoke tests
```bash
npm run smoke-pack-headed
```

## Generate HTML report
```bash
node generate-report.js
```

## Run all feature tests
```bash
npx cypress run --browser chrome --spec "cypress/e2e/*.feature"
```

## Report Screenshots
### Contact Us HTML Report
![Contact Us Report](docs/ContactUs_html_report.png)

### Login Portal HTML Report
![Login Portal Report](docs/LoginPortal_html_report.png)