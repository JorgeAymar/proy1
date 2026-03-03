# Quality Assurance (QA) Plan

## Tooling
- **Framework:** Playwright
- **Target:** `http://localhost:3000`
- **Browsers:** Chromium, Firefox, WebKit

## Test Scenarios

### TC01: Verify Page Load and Metadata
Ensures that the initial handshake and SSR compilation happen successfully.
- **Assertion:** Title matches `/Hello World Next.js/`.

### TC02: Verify Initial UI State
Validates the presence of crucial visual elements such as the `h1` heading, subtitles, and the call-to-action button.
- **Assertion:** `h1` must be visible with text 'Hello World'.
- **Assertion:** Correct initial subtitle.

### TC03: Verify Button Interaction
Tests the dynamic client-side `useState` mutations within the application.
- **Action:** Click "Click Me" button.
- **Assertion:** Subtitle shifts immediately to "You clicked the button! Awesome!".

## Running locally
To run these automated rules, execute:
```bash
npm run test:e2e
```
To view the generated report, use:
```bash
npx playwright show-report
```
