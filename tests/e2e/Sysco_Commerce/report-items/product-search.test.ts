import { test, expect } from '@playwright/test';

test.describe('Report Items - Product Search Test Suite', async () => {

    test.use({ storageState: 'playwright/.auth/SyscoUser.json' });

    test.beforeEach('Login to Sysco application', async ({ page }) => {
        await page.goto('https://shop.sysco.com');
        await page.getByRole('button', { name: 'Select Customer' }).click();
        await page.getByText('Select a Site').click();
        await page.getByPlaceholder('Search sites...').fill('056');
        await page.getByRole('option', { name: '056 - Sysco Boston' }).click();
        await page.getByPlaceholder('Search accounts...').fill('149561');
        await page.getByRole('button', { name: '056-149561' }).click();
        const popUp = page.getByRole('button', { name: 'Don’t show me this again' });
        const exceptionManagementLink = page.getByRole('link', { name: 'Exception Management' });
        await expect(popUp.or(exceptionManagementLink)).toBeVisible();
        if (await popUp.isVisible()) {
            await popUp.click();
        }
        await expect(exceptionManagementLink).toBeVisible();
    });

    test('Search filters products by name (case-insensitive)', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SPICE CINNAMON STICK' })).toBeVisible();
        await page.getByRole('combobox').click();
        await page.getByRole('option', { name: 'Sat, November 14 - Invoice #256737092' }).click();
        await page.getByTestId('report-issue-search-input').fill('potato');
        await expect(page.getByTestId(/^report-issue-product-card-\d+$/)).toHaveCount(3);
        const searchResults = await page.getByTestId(/^report-issue-product-card-\d+$/).all();
        console.log(`Number of searched products are - ${searchResults.length}`);
        for (const result of searchResults) {
            console.log(`Searched Products are - ${await result.textContent()}`);
            expect(await result.textContent()).toContain('POTATO');
        }
        await page.getByRole('button', { name: 'Close modal' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).not.toBeVisible();
    });

    test('Should preserve product selections during search filtering', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SPICE CINNAMON STICK' })).toBeVisible();
        await page.getByRole('combobox').click();
        await page.getByRole('option', { name: 'Sat, November 14 - Invoice #256737092' }).click();
        const productToSelect = page.getByRole('button', { name: 'POTATO MASH YUKON GLD 100% NAT' });
        await productToSelect.click();
        await expect(productToSelect.getByTestId(/^report-issue-product-checkbox-\d+$/)).toHaveText('selected');
        await page.getByTestId('report-issue-search-input').fill('potato');
        await expect(page.getByTestId(/^report-issue-product-card-\d+$/)).toHaveCount(3);
        const searchResults = await page.getByTestId(/^report-issue-product-card-\d+$/).all();
        for (const result of searchResults) {
            expect(await result.textContent()).toContain('POTATO');
        }
        await expect(productToSelect.getByTestId(/^report-issue-product-checkbox-\d+$/)).toHaveText('selected');
        await page.getByRole('button', { name: 'Close modal' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).not.toBeVisible();
    });

    test('Should show empty state when search has no matches', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SPICE CINNAMON STICK' })).toBeVisible();
        await page.getByRole('combobox').click();
        await page.getByRole('option', { name: 'Sat, November 14 - Invoice #256737092' }).click();
        await page.getByTestId('report-issue-search-input').fill('bread');
        await expect(page.getByText('No results found')).toBeVisible();
        await page.getByRole('button', { name: 'Close modal' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).not.toBeVisible();
    });

    test('Should filter products when searching by SUPC', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SPICE CINNAMON STICK' })).toBeVisible();
        await page.getByRole('combobox').click();
        await page.getByRole('option', { name: 'Sat, November 14 - Invoice #256737092' }).click();
        await page.getByTestId('report-issue-search-input').fill('8662284');
        await expect(page.getByTestId(/^report-issue-product-card-\d+$/)).toHaveCount(1);
        await expect(page.getByRole('button', { name: '8662284' })).toBeVisible();
        await page.getByRole('button', { name: 'Close modal' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).not.toBeVisible();
    });

    test('Should handle special characters in search without errors', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SPICE CINNAMON STICK' })).toBeVisible();
        await page.getByRole('combobox').click();
        await page.getByRole('option', { name: 'Sat, November 14 - Invoice #256737092' }).click();
        await page.getByTestId('report-issue-search-input').fill('/');
        await expect(page.getByTestId(/^report-issue-product-card-\d+$/)).toHaveCount(1);
        await expect(page.getByRole('button', { name: 'POTATO FRY 3/8 LONG PHANTM' })).toBeVisible();
        await page.getByRole('button', { name: 'Close modal' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).not.toBeVisible();
    });

    test('Should filter products when searching by numeric values', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SPICE CINNAMON STICK' })).toBeVisible();
        await page.getByRole('combobox').click();
        await page.getByRole('option', { name: 'Sat, November 14 - Invoice #256737092' }).click();
        await page.getByTestId('report-issue-search-input').fill('100');
        await expect(page.getByTestId(/^report-issue-product-card-\d+$/)).toHaveCount(1);
        await expect(page.getByRole('button', { name: 'POTATO MASH YUKON GLD 100% NAT' })).toBeVisible();
        await page.getByRole('button', { name: 'Close modal' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).not.toBeVisible();
    });

});