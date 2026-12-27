import { mergeTests } from '@playwright/test';
import { test as syscoPages } from './pageFixtures';
import { test as syscoState } from './stateFixtures';
import { test as syscoConfig } from './configFixtures';

export const test = mergeTests(syscoPages, syscoState, syscoConfig);
export {expect } from '@playwright/test';