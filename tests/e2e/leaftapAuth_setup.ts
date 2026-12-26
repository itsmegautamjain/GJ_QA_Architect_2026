import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/LeafTapUser.json';

setup('Authenticate Leaftap application', async ({ page }) => {
    const username = process.env.LEAFTAP_USERNAME;
    if (!username) {
        throw new Error('LEAFTAP_USERNAME environment variable is required');
    }
    const password = process.env.LEAFTAP_PASSWORD;
    if (!password) {
        throw new Error('LEAFTAP_PASSWORD environment variable is required');
    }

    await page.goto('https://leaftaps.com/opentaps');
    await page.getByLabel('Username').fill(username);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('.crmsfa')).toBeVisible();
    await page.context().storageState({ path: authFile });
});