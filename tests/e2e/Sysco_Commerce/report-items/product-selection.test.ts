import { test, expect } from '@playwright/test';

test.describe('Report Items - Product Selection Test Suite', async () => {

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

    test('Should display product cards with all required information', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await expect(page.getByRole('button', { name: '4518403' })).toBeVisible();
        await expect(page.getByRole('img', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        const quantityLabel = page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' });
        await expect(quantityLabel).toHaveText(/4/);
        await expect(quantityLabel).toHaveText(/CS/);
    });

    test('Should toggle product selection when clicking card', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        const productCard = page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' });
        await expect(productCard).toBeVisible();
        await expect(productCard).toHaveText(/not-selected/);
        await productCard.click();
        await expect(productCard).toHaveText(/selected/);
        await expect(productCard).not.toHaveText(/not-selected/);
    });

    test('Should accurately display selection count', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await expect(page.getByTestId('report-issue-selection-count')).toHaveText(/1/);
        await page.getByRole('button', { name: 'ARUGULA BABY FRSH' }).click();
        await expect(page.getByTestId('report-issue-selection-count')).toHaveText(/2/);
        await page.getByRole('button', { name: 'ARUGULA BABY FRSH' }).click();
        await expect(page.getByTestId('report-issue-selection-count')).toHaveText(/1/);
    });

    test('Should clear all selections when clicking Deselect All', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await expect(page.getByTestId('report-issue-selection-count')).toHaveText(/1/);
        await page.getByRole('button', { name: 'ARUGULA BABY FRSH' }).click();
        await expect(page.getByTestId('report-issue-selection-count')).toHaveText(/2/);
        await page.getByRole('button', { name: 'Deselect All' }).click();
        await expect(page.getByTestId('report-issue-selection-count')).not.toBeVisible();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toHaveText(/not-selected/);
        await expect(page.getByRole('button', { name: 'ARUGULA BABY FRSH' })).toHaveText(/not-selected/);
    });

    test('Should enable Deselect All button only when products are selected', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Deselect All' })).not.toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await page.getByRole('button', { name: 'ARUGULA BABY FRSH' }).click();
        await expect(page.getByTestId('report-issue-selection-count')).toHaveText(/2/);
        await expect(page.getByRole('button', { name: 'Deselect All' })).toBeVisible();
    });

    test('Should display product with both Case (CS) and Each (EA) quantities', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        const quantityLabelCS = page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' });
        await expect(quantityLabelCS).toHaveText(/4/);
        await expect(quantityLabelCS).toHaveText(/CS/);
        await page.getByRole('combobox').click();
        await page.getByRole('option', { name: 'Mon, November 23 - Invoice #256771948' }).click();
        await expect(page.getByRole('button', { name: 'SPICE CINNAMON STICK' })).toBeVisible();
        const quantityLabelEA = page.getByRole('button', { name: 'SPICE CINNAMON STICK' });
        await expect(quantityLabelEA).toHaveText(/1/);
        await expect(quantityLabelEA).toHaveText(/EA/);
    });

});


// not done
// Should disable previously reported products and show badge