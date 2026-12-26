import { test, expect } from '../../../../fixtures/syscoFixture';

test.describe('Product Navigation Test Suite - hard coded', async () => {

    // test.use({ storageState: 'playwright/.auth/SyscoUser.json' });

    test.beforeEach('Login to Sysco application', async ({ syscoLoginPageAuthenticated,syscoAuthUserPage }, testinfo) => {
        // const syscoConfig = testinfo.project.use as any;
        // await syscoAuthUserPage.goto(syscoConfig.BaseURL);
        await syscoAuthUserPage.goto(`/`);
        await syscoLoginPageAuthenticated.clickSelectCustomer();
        await syscoLoginPageAuthenticated.clickSelectSite();
        await syscoLoginPageAuthenticated.enterSite('056');
        await syscoLoginPageAuthenticated.clickSearchSite();
        await syscoLoginPageAuthenticated.enterAccount(`149561`);
        await syscoLoginPageAuthenticated.clickSearchedAccount();
        const popUp = syscoAuthUserPage.getByRole('button', { name: 'Don’t show me this again' });
        const exceptionManagementLink = syscoAuthUserPage.getByRole('link', { name: 'Exception Management' });
        await expect(popUp.or(exceptionManagementLink)).toBeVisible();
        if (await popUp.isVisible()) {
            await popUp.click();
        }
        await expect(exceptionManagementLink).toBeVisible();
    });

    test('Navigate to a product via navigation menu', async ({ syscoAuthUserPage : page }) => {
        await expect(page.getByTestId('nav-products-trigger')).toBeEnabled();
        await page.getByTestId('nav-products-trigger').click();
        await expect(page.getByTestId('nav-list-item-syy_cust_tax_bakerybread').getByRole('link', { name: 'Bakery & Bread' })).toBeVisible();
        await page.getByTestId('nav-list-item-syy_cust_tax_bakerybread').getByRole('link', { name: 'Bakery & Bread' }).hover();
        await expect(page.getByTestId('nav-list-item-syy_cust_tax_bread').getByRole('link', { name: 'Bread' })).toBeVisible();
        await page.getByTestId('nav-list-item-syy_cust_tax_bread').getByRole('link', { name: 'Bread' }).hover();
        await expect(page.getByTestId('nav-list-item-syy_cust_tax_flatbreads').getByRole('link', { name: 'Flat Bread' })).toBeVisible();
        await page.getByTestId('nav-list-item-syy_cust_tax_flatbreads').getByRole('link', { name: 'Flat Bread' }).click();
        await expect(page.getByRole('heading', { name: 'Flat Breads' })).toBeVisible();
    });

    test('Navigate to a product via navigation menu - Generic method', async ({ syscoAuthUserPage: page }) => {
        let productCategory = 'Bakery & Bread';
        let productSemiCategory = 'Bread';
        const productToNavigate = 'Flat Breads';
        productCategory = productCategory.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '');
        productSemiCategory = productSemiCategory.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '');
        const newProductToNavigate = productToNavigate.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '');
        await expect(page.getByTestId('nav-products-trigger')).toBeEnabled();
        await page.getByTestId('nav-products-trigger').click();
        await expect(page.getByTestId(`nav-list-item-syy_cust_tax_${productCategory}`)).toBeVisible();
        await page.getByTestId(`nav-list-item-syy_cust_tax_${productCategory}`).hover();
        await expect(page.getByTestId(`nav-list-item-syy_cust_tax_${productSemiCategory}`)).toBeVisible();
        await page.getByTestId(`nav-list-item-syy_cust_tax_${productSemiCategory}`).hover();
        await expect(page.getByTestId(`nav-list-item-syy_cust_tax_${newProductToNavigate}`)).toBeVisible();
        await page.getByTestId(`nav-list-item-syy_cust_tax_${newProductToNavigate}`).click();
        await expect(page.getByRole('heading', { name: `${productToNavigate}` })).toBeVisible();
    });

    test('Navigate to a product via navigation menu - another example', async ({ syscoAuthUserPage : page }) => {
        let productCategory = 'Canned & Dry';
        let productSemiCategory = 'Dressings, Oil and Vinegar';
        const productToNavigate = 'Vinegar';
        productCategory = productCategory.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '');
        productSemiCategory = productSemiCategory.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '');
        const newProductToNavigate = productToNavigate.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '');
        await expect(page.getByTestId('nav-products-trigger')).toBeEnabled();
        await page.getByTestId('nav-products-trigger').click();
        await expect(page.getByTestId(`nav-list-item-syy_cust_tax_${productCategory}`)).toBeVisible();
        await page.getByTestId(`nav-list-item-syy_cust_tax_${productCategory}`).hover();
        await expect(page.getByTestId(`nav-list-item-syy_cust_tax_${productSemiCategory}`)).toBeVisible();
        await page.getByTestId(`nav-list-item-syy_cust_tax_${productSemiCategory}`).hover();
        await expect(page.getByTestId(`nav-list-item-syy_cust_tax_${newProductToNavigate}`)).toBeVisible();
        await page.getByTestId(`nav-list-item-syy_cust_tax_${newProductToNavigate}`).click();
        await expect(page.getByRole('heading', { name: `${productToNavigate}` })).toBeVisible();
    });
}); 