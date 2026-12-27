import { test } from '../../../../fixtures/syscoFixture';
import products from '../../../../data/product-navigation/product-navigation.json';

type Subcategory = typeof products.subProduceCategory.subcategory1;

test.describe('Product Navigation Test Suite - via JSON file', () => {
    test.beforeEach('Login to Sysco application', async ({ syscoLoginPageAuthenticated }) => {
        // Resolving this fixture performs the login and session verification.
    });

    function addSubcategoryTests(subCategory: Subcategory): void {
        if (subCategory.product.length === 0) {
            return;
        }

        test.describe(subCategory.name, () => {
            for (const product of subCategory.product) {
                test(`Navigate to ${product}`, async ({ syscoNavigationHomePage: page }) => {
                    await page.verifyProductsNavigationEnabled();
                    await page.clickProductsNavigation();
                    await page.verifyNavigationItemVisible(products.produceCategory);
                    await page.hoverNavigationItem(products.produceCategory);
                    await page.verifyNavigationItemVisible(subCategory.name);
                    await page.hoverNavigationItem(subCategory.name);
                    await page.verifyNavigationItemVisible(product);
                    await page.clickNavigationItem(product);
                    await page.verifyProductHeadingVisible(product);
                });
            }
        });
    }

    addSubcategoryTests(products.subProduceCategory.subcategory1);
    addSubcategoryTests(products.subProduceCategory.subcategory2);
    addSubcategoryTests(products.subProduceCategory.subcategory3);
    addSubcategoryTests(products.subProduceCategory.subcategory4);
    addSubcategoryTests(products.subProduceCategory.subcategory5);
});
