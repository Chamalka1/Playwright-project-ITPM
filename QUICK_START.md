# Quick Start Guide

## First Time Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

3. **Verify test cases are loaded:**
   ```bash
   node test-quick.js
   ```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Only Positive Tests
```bash
npm run test:positive
```

### Run Only Negative Tests
```bash
npm run test:negative
```

### Run Tests with Browser Visible (Headed Mode)
```bash
npm run test:headed
```

### Interactive Test UI
```bash
npm run test:ui
```

## Test Results

After running tests, view the HTML report:
```bash
npm run report
```

Reports are also saved in:
- `test-results/` - Test execution artifacts
- `playwright-report/` - HTML test report

## Test Case Information

- **Total Test Cases:** 36
- **Positive Test Cases:** 26 (Pos_*)
- **Negative Test Cases:** 10 (Neg_*)

## Troubleshooting

1. **Tests timeout:** The website might be slow. Increase timeout in `playwright.config.js`
2. **Selectors not found:** Website structure may have changed. Update `pages/swift-translator-page.js`
3. **Excel file error:** Ensure `IT23228894.xlsx` is in the project root

## Notes

- Tests automatically read from Excel file
- Each test case becomes a separate test
- Translation happens automatically as you type
- Tests wait for translation to complete before validation
