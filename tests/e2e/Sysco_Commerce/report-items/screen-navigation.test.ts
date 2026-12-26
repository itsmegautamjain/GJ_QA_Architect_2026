import { test, expect } from '@playwright/test';

test.describe('Report Items - Screen Navigation Test Suite', async () => {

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

    test('Should disable Next button when no products are selected', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Continue' })).toBeDisabled();
    });

    test('Should enable Next button and navigate to Screen 2 when product selected', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Continue' })).toBeDisabled();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await expect(page.getByRole('button', { name: 'Continue' })).toBeEnabled();
        await page.getByRole('button', { name: 'Continue' }).click();
        await expect(page.getByRole('button', { name: 'Back to items' })).toBeVisible();
    });

    test('Should display all selected products on Screen 2 with detail forms', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Continue' })).toBeDisabled();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await expect(page.getByRole('button', { name: 'Continue' })).toBeEnabled();
        await page.getByRole('button', { name: 'ARUGULA BABY FRSH' }).click();
        await page.getByRole('button', { name: 'Continue' }).click();
        await expect(page.getByRole('button', { name: 'Back to items' })).toBeVisible();
        const item = page.getByTestId(/report-issue-item-\d+/);
        await expect(item.getByText('SHORTENING FRY LIQ CLR ZTF')).toBeVisible();
        await item.getByText('ARUGULA BABY FRSH').scrollIntoViewIfNeeded();
        await expect(item.getByText('ARUGULA BABY FRSH')).toBeVisible();
    });

    test('Should preserve product selections when navigating back from Screen 2', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Continue' })).toBeDisabled();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await expect(page.getByRole('button', { name: 'Continue' })).toBeEnabled();
        await page.getByRole('button', { name: 'ARUGULA BABY FRSH' }).click();
        await page.getByRole('button', { name: 'Continue' }).click();
        await expect(page.getByRole('button', { name: 'Back to items' })).toBeVisible();
        const item = page.getByTestId(/report-issue-item-\d+/);
        await expect(item.getByText('SHORTENING FRY LIQ CLR ZTF')).toBeVisible();
        await item.getByText('ARUGULA BABY FRSH').scrollIntoViewIfNeeded();
        await expect(item.getByText('ARUGULA BABY FRSH')).toBeVisible();
        await page.getByRole('button', { name: 'Back to items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toHaveText(/selected/);
        await expect(page.getByRole('button', { name: 'ARUGULA BABY FRSH' })).toHaveText(/selected/);
    });
});