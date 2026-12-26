import { test, expect } from '@playwright/test';

test.describe('Report Items - Quantity Input Test Suite', async () => {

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

    test('Should validate Case quantity against max shipped quantity', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await page.getByRole('button', { name: 'Continue' }).click();
        const maxShippedQty = await page.locator('div', { has: page.locator('> label:has-text("Cases")') }).textContent();
        const maxShippedQtyValue = parseInt(maxShippedQty?.match(/\d+/g)?.[0] ?? '0', 10);
        console.log('Max Shipped Quantity:', maxShippedQtyValue);
        const qtyBox = page.getByTestId(/report-issue-case-qty-\d+/);
        await qtyBox.fill('3');
        const enteredQty = await qtyBox.inputValue();
        console.log('Entered Quantity:', enteredQty);
        const enteredQtyValue = parseInt(enteredQty ?? '0', 10);
        expect(enteredQtyValue).toBeLessThanOrEqual(maxShippedQtyValue);
    });

    test('Should validate Each quantity against max shipped quantity', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('combobox').click();
        await page.getByRole('option', { name: 'Mon, November 23 - Invoice #256771948' }).click();
        await expect(page.getByRole('button', { name: 'SPICE CINNAMON STICK' })).toBeVisible();
        await page.getByRole('button', { name: 'SPICE CINNAMON STICK' }).click();
        await page.getByRole('button', { name: 'Continue' }).click();
        const maxShippedQty = await page.locator('div', { has: page.locator('> label:has-text("Eaches")') }).textContent();
        const maxShippedQtyValue = parseInt(maxShippedQty?.match(/\d+/g)?.[0] ?? '0', 10);
        console.log('Max Shipped Quantity:', maxShippedQtyValue);
        const qtyBox = page.getByTestId(/report-issue-each-qty-\d+/);
        await qtyBox.fill('1');
        const enteredQty = await qtyBox.inputValue();
        console.log('Entered Quantity:', enteredQty);
        const enteredQtyValue = parseInt(enteredQty ?? '0', 10);
        expect(enteredQtyValue).toBeLessThanOrEqual(maxShippedQtyValue);
    });
});

// Not done ->
// Should allow decimal input for catch weight items
// Should require at least one quantity greater than zero