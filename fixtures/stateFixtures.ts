import { test as base, BrowserContext, Page, TestInfo } from '@playwright/test';
import path from 'path';

const syscoUserPath = path.resolve(__dirname, '../playwright/.auth/SyscoUser.json');
const leafTapUserPath = path.resolve(__dirname, '../playwright/.auth/LeafTapUser.json');

async function closeContextAndHandleVideo(context: BrowserContext, page: Page, testInfo: TestInfo): Promise<void> {
    const video = page.video();
    await context.close();

    if (!video) {
        return;
    }

    if (testInfo.status !== testInfo.expectedStatus) {
        await testInfo.attach('video', {
            path: await video.path(),
            contentType: 'video/webm'
        });
    } else {
        await video.delete();
    }
}

type AuthUsers = {
    syscoAuthUserPage: Page;
    LeafTapAuthUserPage: Page;
}

export const test = base.extend<AuthUsers>({
    syscoAuthUserPage: async ({ browser }, use, testinfo) => {
        const context = await browser.newContext({
            storageState: syscoUserPath,
            recordVideo: { dir: testinfo.outputDir }
        });
        const page = await context.newPage();
        try {
            if (process.env.USE_CUSTOM_CONFIG?.toUpperCase() === 'FALSE') {
                await page.goto('/');
            } else {
                const appConfig = testinfo.project.use as any;
                await page.goto(appConfig.BaseURL);
            }
            await use(page);
        } finally {
            await closeContextAndHandleVideo(context, page, testinfo);
        }
    },
    LeafTapAuthUserPage: async ({ browser }, use, testInfo) => {
        const context = await browser.newContext({
            storageState: leafTapUserPath,
            recordVideo: { dir: testInfo.outputDir }
        });
        const page = await context.newPage();
        try {
            await use(page);
        } finally {
            await closeContextAndHandleVideo(context, page, testInfo);
        }
    }
});