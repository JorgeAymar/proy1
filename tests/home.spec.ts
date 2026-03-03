import { test, expect } from '@playwright/test';

test.describe('Next.js Hello World App', () => {

  // TC01: Verify Page Load and Metadata
  test('TC01: Verify Page Load and Metadata', async ({ page }) => {
    await page.goto('/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Hello World Next.js/);
  });

  // TC02: Verify Initial UI State
  test('TC02: Verify Initial UI State', async ({ page }) => {
    await page.goto('/');

    // Verify the main heading is visible and has correct text
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Hello World');

    // Verify the subtitle text
    const subtitle = page.locator('p.subtitle');
    await expect(subtitle).toBeVisible();
    await expect(subtitle).toHaveText('Welcome to your new Next.js application.');

    // Verify the central button is visible
    const button = page.locator('button.action-btn');
    await expect(button).toBeVisible();
    await expect(button).toHaveText('Click Me');
  });

  // TC03: Verify Button Interaction
  test('TC03: Verify Button Interaction', async ({ page }) => {
    await page.goto('/');

    // Identify the button and the subtitle
    const button = page.locator('button.action-btn');
    const subtitle = page.locator('p.subtitle');

    // Click the button
    await button.click();

    // Verify the subtitle has dynamically updated
    await expect(subtitle).toHaveText('You clicked the button! Awesome!');
  });

});
