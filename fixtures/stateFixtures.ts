import { test as base, Page } from '@playwright/test';
import path from 'path';

const syscoUserPath = path.resolve(__dirname, '../playwright/.auth/SyscoUser.json');
const leafTapUserPath = path.resolve(__dirname, '../playwright/.auth/LeafTapUser.json');

type AuthUsers = {
    syscoAuthUserPage: Page;
    LeafTapAuthUserPage: Page;
}

export const test = base.extend<AuthUsers>({
    syscoAuthUserPage: async ({ browser }, use, testinfo) => {
        const context = await browser.newContext({ storageState: syscoUserPath });
        const page = await context.newPage();
        if (process.env.USE_CUSTOM_CONFIG?.toUpperCase() === 'FALSE') {
            await page.goto('/');
        } else {
            const appConfig = testinfo.project.use as any;
            await page.goto(appConfig.BaseURL);
        }
        await use(page);
        await context.close();
    },
    LeafTapAuthUserPage: async ({ browser }, use) => {
        const context = await browser.newContext({ storageState: leafTapUserPath });
        const page = await context.newPage();
        await use(page);
        await context.close();
    }
});