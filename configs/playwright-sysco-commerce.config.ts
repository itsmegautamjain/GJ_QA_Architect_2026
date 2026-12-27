import { defineConfig } from '@playwright/test';
import baseConfig from '../playwright.config';
import { AppFixtures } from '../fixtures/configFixtures';

export default defineConfig<AppFixtures>({
    ...baseConfig,
    testDir: '../tests/e2e',
    use: {
        ...baseConfig.use,
        Env: 'prod',
        BaseURL: process.env.SYSCO_URL,
        AppName: `Sysco`,
    },
    projects: [
        {
            name: 'chromium',
        }
    ]
});