import { test } from '../../../../fixtures/syscoFixture';
import { PRODUCT_NAVIGATION,PRODUCT2_NAVIGATION  } from '../../../../data/constants/constants_Sysco';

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
        await page.verifyProductsNavigationEnabled();
        await page.clickProductsNavigation();
        await page.verifyNavigationItemVisible(PRODUCT_NAVIGATION.PRODUCT_CATEGORY);
        await page.hoverNavigationItem(PRODUCT_NAVIGATION.PRODUCT_CATEGORY);
        await page.verifyNavigationItemVisible(PRODUCT_NAVIGATION.PRODUCT_SEMICATEGORY);
        await page.hoverNavigationItem(PRODUCT_NAVIGATION.PRODUCT_SEMICATEGORY);
        await page.verifyNavigationItemVisible(PRODUCT_NAVIGATION.PRODUCT_TO_NAVIGATE);
        await page.clickNavigationItem(PRODUCT_NAVIGATION.PRODUCT_TO_NAVIGATE);
        await page.verifyProductHeadingVisible(PRODUCT_NAVIGATION.PRODUCT_TO_NAVIGATE);
    });

    test('Navigate to a product via navigation menu - another example', async ({ syscoNavigationHomePage: page }) => {
        await page.verifyProductsNavigationEnabled();
        await page.clickProductsNavigation();
        await page.verifyNavigationItemVisible(PRODUCT2_NAVIGATION.PRODUCT_CATEGORY);
        await page.hoverNavigationItem(PRODUCT2_NAVIGATION.PRODUCT_CATEGORY);
        await page.verifyNavigationItemVisible(PRODUCT2_NAVIGATION.PRODUCT_SEMICATEGORY);
        await page.hoverNavigationItem(PRODUCT2_NAVIGATION.PRODUCT_SEMICATEGORY);
        await page.verifyNavigationItemVisible(PRODUCT2_NAVIGATION.PRODUCT_TO_NAVIGATE);
        await page.clickNavigationItem(PRODUCT2_NAVIGATION.PRODUCT_TO_NAVIGATE);
        await page.verifyProductHeadingVisible(PRODUCT2_NAVIGATION.PRODUCT_TO_NAVIGATE);
    });
}); 