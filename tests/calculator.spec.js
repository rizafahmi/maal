import { test, expect } from '@playwright/test';

test.describe('Zakat Maal Calculator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('loads with default values and correct Nisab', async ({ page }) => {
    // Specifically target the main H1 with the correct text to avoid dev toolbar collisions
    await expect(page.locator('h1', { hasText: 'Kalkulator Zakat Maal' }).first()).toBeVisible();
    
    // Wait for the gold fetch to finish to verify Nisab dynamically
    await expect(page.locator('#gold-fetch-status.success')).toBeVisible({ timeout: 10000 });

    // Check initial total assets
    await expect(page.locator('#result-total-assets')).toContainText('Rp 0');
    
    // Check default warning status
    await expect(page.locator('#status-message')).toHaveText('Total hartamu belum mencapai batas Nisab.');
  });

  test('calculates correct Zakat when assets reach Nisab', async ({ page }) => {
    // Wait for initial API load to not interfere
    await expect(page.locator('#gold-fetch-status.success')).toBeVisible({ timeout: 10000 });

    // Fill assets above dynamically loaded Nisab (e.g. 500 million each -> 1 Billion total)
    await page.fill('#asset-cash', '500000000');
    await page.fill('#asset-savings', '500000000');

    // Verification
    await expect(page.locator('#result-total-assets')).toContainText('1.000.000.000');
    
    // Zakat should be 2.5% of 1,000,000,000 = 25,000,000
    await expect(page.locator('#result-zakat')).toContainText('25.000.000');

    // Status message should update to success
    await expect(page.locator('#status-message')).toHaveClass(/success/);
    await expect(page.locator('#status-message')).toContainText('Alhamdulillah, hartamu telah mencapai Nisab');
  });

  test('recalculates Nisab dynamically when gold price changes', async ({ page }) => {
    // Wait for initial API load
    await expect(page.locator('#gold-fetch-status.success')).toBeVisible({ timeout: 10000 });

    // Change gold price from 2.300.000 to 2.000.000
    await page.fill('#gold-price', '2000000');

    // Nisab should be 85 * 2,000,000 = 170.000.000
    await expect(page.locator('#result-nisab')).toContainText('170.000.000');
  });

  test('handles zero assets and prevents NaN', async ({ page }) => {
    // Wait for initial API load
    await expect(page.locator('#gold-fetch-status.success')).toBeVisible({ timeout: 10000 });

    // Initially zero
    await page.fill('#asset-cash', '');
    await page.fill('#asset-savings', '');
    
    await expect(page.locator('#result-total-assets')).toContainText('Rp 0');
    await expect(page.locator('#result-zakat')).toContainText('Rp 0');

    // Fill some value
    await page.fill('#asset-cash', '50000');
    await expect(page.locator('#result-total-assets')).toContainText('50.000');
  });
});
