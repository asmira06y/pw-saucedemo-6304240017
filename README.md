# pw-saucedemo

![Playwright Tests](https://github.com/asmira06y/pw-saucedemo-6304240017/actions/workflows/playwright.yml/badge.svg)

Test otomasi E2E untuk [Swag Labs (saucedemo.com)](https://www.saucedemo.com) memakai **Playwright** (JavaScript),
dengan pola Page Object Model, custom fixture, dan data-driven test. Dijalankan otomatis di **GitHub Actions**
pada Chromium, Firefox, dan WebKit.

## Menjalankan di lokal

    npm install
    npx playwright install
    npx playwright test
    npx playwright test --project=chromium
    npx playwright test --headed
    npx playwright show-report

Password default `secret_sauce`; di CI dibaca dari GitHub Secret `SAUCE_PASSWORD`.

## Struktur folder

    pw-saucedemo/
    ├── .github/workflows/playwright.yml
    ├── pages/
    │   ├── LoginPage.js
    │   ├── InventoryPage.js
    │   ├── CartPage.js
    │   └── CheckoutPage.js
    ├── tests/
    │   ├── fixtures.js
    │   ├── 01-login-pertama.spec.js
    │   ├── login.spec.js
    │   ├── checkout.spec.js
    │   ├── keranjang-urutan.spec.js
    │   └── problem-user.spec.js
    ├── playwright.config.js
    └── package.json

## CI

Workflow berjalan pada setiap push ke `main` dan setiap pull request. Report HTML tiap browser
tersimpan sebagai artefak `playwright-report-<browser>`.