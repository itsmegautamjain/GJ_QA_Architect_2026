import { test as base } from '@playwright/test';

export type AppFixtures = {
    Env: string;
    BaseURL: string;
    AppName: string;
};

export const test = base.extend<AppFixtures>({
    Env: ['', { option: true }],
    BaseURL: ['', { option: true }],
    AppName: ['', { option: true }]
});