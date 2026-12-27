import { mergeTests } from '@playwright/test';
import { test as leafTapState } from '../fixtures/stateFixtures';
import { test as leafTapConfig } from '../fixtures/configFixtures';

export const test = mergeTests(leafTapState, leafTapConfig);

export { expect } from '@playwright/test';