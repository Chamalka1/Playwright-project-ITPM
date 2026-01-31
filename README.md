# Swift Translator Test Automation

This project contains automated test cases for the Swift Translator website (https://www.swifttranslator.com/) using Playwright.

## Project Structure

```
.
├── tests/
│   ├── positive-tests.spec.js    # Positive test cases automation
│   └── negative-tests.spec.js    # Negative test cases automation
├── pages/
│   └── swift-translator-page.js  # Page Object Model for Swift Translator
├── IT23228894.xlsx               # Original test cases Excel file (reference only)
├── playwright.config.js          # Playwright configuration
└── package.json                  # Project dependencies

```

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Only Positive Test Cases
```bash
npm run test:positive
```

### Run Only Negative Test Cases
```bash
npm run test:negative
```

### Run Tests in Headed Mode (with browser visible)
```bash
npm run test:headed
```

### Run Tests with UI Mode (interactive)
```bash
npm run test:ui
```

### Debug Tests
```bash
npm run test:debug
```

## View Test Reports

After running tests, view the HTML report:
```bash
npm run report
```

## Test Case Structure

All test cases are **hardcoded** directly in the test files:
- `tests/positive-tests.spec.js` - Contains 26 positive test cases (Pos_*)
- `tests/negative-tests.spec.js` - Contains 10 negative test cases (Neg_*)

Each test case includes:
- **TC ID**: Test case identifier (Pos_* for positive, Neg_* for negative)
- **Test case name**: Description of the test case
- **Input**: Singlish text to translate
- **Expected output**: Expected Sinhala translation
- **Issue description**: Notes about the test case (for negative tests)

## Test Execution

The automation framework:
1. Uses hardcoded test cases from the test files
2. Dynamically creates test cases for each entry in the arrays
3. Executes each test case on the Swift Translator website
4. Validates the translation output
5. Generates test reports

## Positive Test Cases

Positive test cases (Pos_*) verify that:
- Valid Singlish input is correctly translated to Sinhala
- The translation output is not empty
- The translation matches expected output (when provided)

## Negative Test Cases

Negative test cases (Neg_*) verify that:
- Invalid or edge case inputs are handled appropriately
- Empty inputs result in empty outputs
- Error conditions are handled correctly

## Configuration

Playwright configuration can be modified in `playwright.config.js`:
- Change browser (chromium, firefox, webkit)
- Adjust timeouts
- Modify retry settings
- Configure reporters

## Troubleshooting

1. **Tests fail with timeout**: Increase timeout in `playwright.config.js` or check network connectivity
2. **Browser not installed**: Run `npx playwright install`
3. **Selectors not working**: The website structure may have changed. Update selectors in `pages/swift-translator-page.js`
4. **To modify test cases**: Edit the test case arrays directly in `tests/positive-tests.spec.js` or `tests/negative-tests.spec.js`

## Notes

- The framework waits for translations to complete before validation
- Some test cases may need adjustment based on actual website behavior
- Test results are saved in `test-results/` directory
- HTML reports are generated in `playwright-report/` directory
