import { test } from '../../../../fixtures/leafTapFixture';
import { expect } from '@playwright/test';

test.describe('Leaftap Home Page Test Suite - Leads context', async () => {

    test.use({ storageState: 'playwright/.auth/LeafTapUser.json' });

    test.beforeEach('Login to Leaftap application', async ({ LeafTapAuthUserPage }, testinfo) => {
        if (process.env.USE_CUSTOM_CONFIG?.toUpperCase() === 'FALSE') {
            await LeafTapAuthUserPage.goto('/');
        } else {
            const appConfig = testinfo.project.use as any;
            await LeafTapAuthUserPage.goto(appConfig.BaseURL);
        }
        await expect(LeafTapAuthUserPage.locator('.crmsfa')).toBeVisible();
        await LeafTapAuthUserPage.locator('.crmsfa').click();
        await expect(LeafTapAuthUserPage.getByRole('link', { name: 'My Home' })).toBeVisible();
    });

    test('Verify Home Page title', async ({ LeafTapAuthUserPage: page }) => {
        await expect(page).toHaveTitle(/My Home | opentaps CRM/);
    });

    test('Verify Create Lead link is available in Shortcuts on my Home Page', async ({ page }) => {
        await expect(page.locator('#left-content-column').getByRole('link', { name: 'Create Lead' })).toBeVisible();
    });

    test('Create Lead from Home page Shortcuts', async ({ page }) => {
        await expect(page.locator('#quickNewLead')).toBeVisible();
        await page.locator('#quickNewLead').click();
        await page.locator('#quickNewLead').getByLabel('Company Name:').fill('Syntel');
        await page.locator('#quickNewLead').getByRole('textbox', { name: 'First Name:' }).fill('Ajay');
        await page.locator('#quickNewLead').getByRole('textbox', { name: 'Last Name:' }).fill('Mittal');
        await page.getByRole('button', { name: 'Create Lead' }).click();
        await expect(page.getByText('One Moment...')).toBeVisible();
        await expect(page.getByText('One Moment...')).not.toBeVisible();
    });

    test('Verify the mandatory fields in Create Lead form', async ({ page }) => {
        await expect(page.locator('#quickNewLead')).toBeVisible();
        await page.locator('#quickNewLead').click();
        await page.getByRole('button', { name: 'Create Lead' }).click();
        const companyNameClass = await page.locator('#quickNewLead').getByLabel('Company Name:').getAttribute('class');
        const firstNameClass = await page.locator('#quickNewLead').getByRole('textbox', { name: 'First Name:' }).getAttribute('class');
        const lastNameClass = await page.locator('#quickNewLead').getByRole('textbox', { name: 'Last Name:' }).getAttribute('class');
        console.log('Company Name field class attribute:', companyNameClass);
        console.log('First Name field class attribute:', firstNameClass);
        console.log('Last Name field class attribute:', lastNameClass);
        expect(companyNameClass).toContain('invalid');
        expect(firstNameClass).toContain('invalid');
        expect(lastNameClass).toContain('invalid');
    });

    test('Verify the mandatory fields in Create Lead form - using toHaveClass', async ({ page }) => {
        await expect(page.locator('#quickNewLead')).toBeVisible();
        await page.locator('#quickNewLead').click();
        await page.getByRole('button', { name: 'Create Lead' }).click();
        await expect(page.locator('#quickNewLead').getByLabel('Company Name:')).toHaveClass(/invalid/);
        await expect(page.locator('#quickNewLead').getByRole('textbox', { name: 'First Name:' })).toHaveClass(/invalid/);
        await expect(page.locator('#quickNewLead').getByRole('textbox', { name: 'Last Name:' })).toHaveClass(/invalid/);
    });

    test('Create Lead from Home page Shortcuts using Phone and Email', async ({ page }) => {
        await expect(page.locator('#quickNewLead')).toBeVisible();
        await page.locator('#quickNewLead').click();
        await page.locator('#quickNewLead').getByLabel('Company Name:').fill('Syntel');
        await page.locator('#quickNewLead').getByRole('textbox', { name: 'First Name:' }).fill('Ajay');
        await page.locator('#quickNewLead').getByRole('textbox', { name: 'Last Name:' }).fill('Mittal');
        await page.locator('#quickNewLead').locator('[name="primaryPhoneNumber"]').fill('502-555-5555');
        await page.locator('#quickNewLead').getByLabel('E-Mail Address:').fill('testLeafGJ@test.com');
        await page.getByRole('button', { name: 'Create Lead' }).click();
        await expect(page.getByText('One Moment...')).toBeVisible();
        await expect(page.getByText('One Moment...')).not.toBeVisible();
    });

    test('Verify the non-mandatory fields in Create Lead form', async ({ page }) => {
        await expect(page.locator('#quickNewLead')).toBeVisible();
        await page.locator('#quickNewLead').click();
        await page.getByRole('button', { name: 'Create Lead' }).click();
        await expect(page.locator('#quickNewLead').getByLabel('Company Name:')).toHaveClass(/invalid/);
        await expect(page.locator('#quickNewLead').getByRole('textbox', { name: 'First Name:' })).toHaveClass(/invalid/);
        await expect(page.locator('#quickNewLead').getByRole('textbox', { name: 'Last Name:' })).toHaveClass(/invalid/);
        await expect(page.locator('#quickNewLead').locator('[name="primaryPhoneNumber"]')).not.toHaveClass(/invalid/);
        await expect(page.locator('#quickNewLead').getByLabel('E-Mail Address:')).not.toHaveClass(/invalid/);
    });

    test('Verify Lead creation is not allowed when only phone and email is provided and mandatory fields are not provided', async ({ page }) => {
        await expect(page.locator('#quickNewLead')).toBeVisible();
        await page.locator('#quickNewLead').click();
        await page.locator('#quickNewLead').locator('[name="primaryPhoneNumber"]').fill('502-555-5555');
        await page.locator('#quickNewLead').getByLabel('E-Mail Address:').fill('testLeafGJ@test.com');
        await page.getByRole('button', { name: 'Create Lead' }).click();
        await expect(page.locator('#quickNewLead').getByLabel('Company Name:')).toHaveClass(/invalid/);
        await expect(page.locator('#quickNewLead').getByRole('textbox', { name: 'First Name:' })).toHaveClass(/invalid/);
        await expect(page.locator('#quickNewLead').getByRole('textbox', { name: 'Last Name:' })).toHaveClass(/invalid/);
        await expect(page.getByText('One Moment...')).not.toBeVisible();
    });

    test('Verify all 3 fields of Phone Number including tooltip', async ({ page }) => {
        await expect(page.locator('#quickNewLead')).toBeVisible();
        await page.locator('#quickNewLead').click();
        const countryCodeField = page.locator('#quickNewLead').locator('[name="primaryPhoneCountryCode"]');
        const areaCodeField = page.locator('#quickNewLead').locator('[name="primaryPhoneAreaCode"]');
        const phoneNumberField = page.locator('#quickNewLead').locator('[name="primaryPhoneNumber"]');
        await countryCodeField.hover();
        await expect(page.locator('.x-tip-body')).toHaveText('Country Code');
        await page.locator('#quickNewLead').getByLabel('E-Mail Address:').click();
        await areaCodeField.hover();
        await expect(page.locator('.x-tip-body').nth(1)).toHaveText('Area Code');
        await page.reload();
        await page.waitForLoadState();
        await page.locator('#quickNewLead').getByLabel('E-Mail Address:').click();
        await phoneNumberField.hover();
        await expect(page.locator('.x-tip-body')).toHaveText('Phone Number');
    });

    test('Verify clicking on Create Lead link from Shortcuts navigates to Leads tab', async ({ page }) => {
        await expect(page.locator('#left-content-column').getByRole('link', { name: 'Create Lead' })).toBeVisible();
        await page.locator('#left-content-column').getByRole('link', { name: 'Create Lead' }).click();
        const selectedTab = page.locator('li', { has: page.getByRole('link', { name: 'Leads', exact: true }) });
        await expect(selectedTab).toHaveClass(/sectionTabButtonSelected/);
    });
});