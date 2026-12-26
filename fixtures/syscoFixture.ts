import { mergeTests } from '@playwright/test';
import { test as syscoPages } from './pageFixtures';
import { test as syscoState } from './stateFixtures';

export const test = mergeTests(syscoPages, syscoState);
export {expect } from '@playwright/test';