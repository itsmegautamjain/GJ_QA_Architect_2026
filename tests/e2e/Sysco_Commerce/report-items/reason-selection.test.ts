import { test, expect } from '@playwright/test';

test.describe('Report Items - Reason Selection Test Suite', async () => {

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

    test('Should display the six customer-facing reason labels', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await expect(page.getByRole('button', { name: 'Continue' })).toBeEnabled();
        await page.getByRole('button', { name: 'Continue' }).click();
        await expect(page.getByRole('button', { name: 'Back to items' })).toBeVisible();
        await page.getByTestId(/report-issue-reason-\d+/).click();
        const reasonText = ['Product quality concern/Spoilage', 'Received wrong item', 'Produce is spoiled',
            'Product was damaged on arrival', 'Received weight does not match invoice', 'Product was not delivered'
        ];
        const reasonOption = page.getByRole('option');
        await expect(reasonOption).toHaveCount(6);
        for (const reason of reasonText) {
            await expect(reasonOption.getByText(reason)).toBeVisible();
            console.log(`Reason option "${reason}" is visible on the page.`);
        }
    });

    test('Should hide photo upload section when "Product was not delivered" is selected', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await expect(page.getByRole('button', { name: 'Continue' })).toBeEnabled();
        await page.getByRole('button', { name: 'Continue' }).click();
        await expect(page.getByRole('button', { name: 'Back to items' })).toBeVisible();
        await page.getByRole('button', { name: 'Sysco Sticker Photo' }).scrollIntoViewIfNeeded();
        await expect(page.getByRole('button', { name: 'Sysco Sticker Photo' })).toBeVisible();
        await page.getByTestId(/report-issue-reason-\d+/).scrollIntoViewIfNeeded();
        await page.getByTestId(/report-issue-reason-\d+/).click();
        const reasonOption = page.getByRole('option', { name: 'Product was not delivered' });
        await reasonOption.click();
        await page.getByTestId(/report-issue-description-\d+/).scrollIntoViewIfNeeded();
        await expect(page.getByRole('button', { name: 'Sysco Sticker Photo' })).not.toBeVisible();
    });

    test('Should allow different reason codes for each product', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await page.getByRole('button', { name: 'ARUGULA BABY FRSH' }).click();
        await expect(page.getByRole('button', { name: 'Continue' })).toBeEnabled();
        await page.getByRole('button', { name: 'Continue' }).click();
        await expect(page.getByRole('button', { name: 'Back to items' })).toBeVisible();
        const firstItem = page.getByTestId(/report-issue-item-\d+/).filter({ hasText: 'SHORTENING FRY LIQ CLR ZTF' });
        const firstItemReasonDropdown = firstItem.getByTestId(/report-issue-reason-\d+/);
        await firstItemReasonDropdown.click();
        await page.getByRole('option', { name: 'Product quality concern/Spoilage' }).click();
        const secondItem = page.getByTestId(/report-issue-item-\d+/).filter({ hasText: 'ARUGULA BABY FRSH' });
        await secondItem.scrollIntoViewIfNeeded();
        const secondItemReasonDropdown = secondItem.getByTestId(/report-issue-reason-\d+/);
        await secondItemReasonDropdown.click();
        await page.getByRole('option', { name: 'Received wrong item' }).click();
        await page.getByRole('button', { name: 'Close modal' }).click();
    });
});