import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/SyscoUser.json';

setup('Authenticate Sysco application', async ({ page }) => {
    await page.goto('https://shop.sysco.com');
    if (!process.env.SYSCO_USERNAME) throw new Error('SYSCO_USERNAME required');
    if (!process.env.SYSCO_PASSWORD) throw new Error('SYSCO_PASSWORD required');
    
    await page.getByRole('textbox',{ name:'Email or Username*'}).fill(process.env.SYSCO_USERNAME);
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByPlaceholder('Email, phone, or Skype').fill(process.env.SYSCO_USERNAME);
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByPlaceholder('Password').fill(process.env.SYSCO_PASSWORD);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByRole('heading', { name: 'Everything you need to keep your kitchen moving.'})).toBeVisible();
    await page.context().storageState({ path: authFile });
});