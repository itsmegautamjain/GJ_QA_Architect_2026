import { test as teardown } from '@playwright/test';
import { exec } from 'node:child_process';

teardown('Open reports after run', async ({ }) => {
    console.log('Opening reports');
});