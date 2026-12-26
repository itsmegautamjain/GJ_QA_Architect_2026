import {defineConfig, devices} from '@playwright/test';
import baseConfig from '../playwright.config';
import {AppFixtures} from '../fixtures/configFixtures';

export default defineConfig<AppFixtures>({
    ...baseConfig,
    testDir: '../tests/e2e',

    use: {
        ...baseConfig.use,
        Env: 'prod',
        BaseURL: `https://leaftaps.com/opentaps`,
        AppName: `LeafTap`,
    },
    projects: [
        {
            name: 'chromium',
        }
    ]
})