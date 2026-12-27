import { test } from '../../../../fixtures/syscoFixture';
import { NavigationHomePage } from '../../../../pages/navigationHomePage';

test.describe('Product Navigation Test Suite - hard coded', async () => {

    test.beforeEach('Login to Sysco application', async ({ syscoLoginPageAuthenticated }) => {
        console.log('Logging in to the application');
    });

    test('Navigate to a product via navigation menu', async ({ syscoNavigationHomePage: page }) => {
        await page.verifyProductsNavigationEnabled();
        await page.clickProductsNavigation();
        await page.verifyBakeryBreadVisible();
        await page.hoverBakeryBread();
        await page.verifyBreadVisible();
        await page.hoverBread();
        await page.verifyFlatBreadVisible();
        await page.clickFlatBread();
        await page.verifyFlatBreadsHeadingVisible();
    });

    test('Navigate to a product via navigation menu - Generic method', async ({ syscoNavigationHomePage: page }) => {
        const productCategory = 'Bakery & Bread';
        const productSemiCategory = 'Bread';
        const productToNavigate = 'Flat Breads';
        await page.verifyProductsNavigationEnabled();
        await page.clickProductsNavigation();
        await page.verifyNavigationItemVisible(productCategory);
        await page.hoverNavigationItem(productCategory);
        await page.verifyNavigationItemVisible(productSemiCategory);
        await page.hoverNavigationItem(productSemiCategory);
        await page.verifyNavigationItemVisible(productToNavigate);
        await page.clickNavigationItem(productToNavigate);
        await page.verifyProductHeadingVisible(productToNavigate);
    });

    test('Navigate to a product via navigation menu - another example', async ({ syscoNavigationHomePage: page }) => {
        const productCategory = 'Canned & Dry';
        const productSemiCategory = 'Dressings, Oil and Vinegar';
        const productToNavigate = 'Vinegar';
        await page.verifyProductsNavigationEnabled();
        await page.clickProductsNavigation();
        await page.verifyNavigationItemVisible(productCategory);
        await page.hoverNavigationItem(productCategory);
        await page.verifyNavigationItemVisible(productSemiCategory);
        await page.hoverNavigationItem(productSemiCategory);
        await page.verifyNavigationItemVisible(productToNavigate);
        await page.clickNavigationItem(productToNavigate);
        await page.verifyProductHeadingVisible(productToNavigate);
    });
}); 