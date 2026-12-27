import { test } from '../../../../fixtures/syscoFixture';
import path from 'path';
import { parseCSV } from '../../../../utils/csv-parser';

type ProductGroup = {
    produceCategory: string;
    subProduceCategory: string;
    products: string[];
};

const filePath = path.resolve(__dirname, '../../../../data/product-navigation/product-navigation.csv');
const rows = parseCSV(filePath);
const productGroups = new Map<string, ProductGroup>();

for (const row of rows) {
    const product = row.product.trim();
    if (!product) {
        continue;
    }

    const key = JSON.stringify([row.produceCategory, row.subProduceCategory]);
    let group = productGroups.get(key);

    if (!group) {
        group = {
            produceCategory: row.produceCategory,
            subProduceCategory: row.subProduceCategory,
            products: [],
        };
        productGroups.set(key, group);
    }

    group.products.push(product);
}

test.describe('Product Navigation Test Suite - via CSV file', () => {
    test.beforeEach('Login to Sysco application', async ({ syscoLoginPageAuthenticated }) => {
        // Resolving this fixture performs the login and session verification.
    });

    for (const group of productGroups.values()) {
        test.describe(`${group.produceCategory} / ${group.subProduceCategory}`, () => {
            for (const product of group.products) {
                test(`Navigate to ${product}`, async ({ syscoNavigationHomePage: page }) => {
                    await page.verifyProductsNavigationEnabled();
                    await page.clickProductsNavigation();
                    await page.verifyNavigationItemVisible(group.produceCategory);
                    await page.hoverNavigationItem(group.produceCategory);
                    await page.verifyNavigationItemVisible(group.subProduceCategory);
                    await page.hoverNavigationItem(group.subProduceCategory);
                    await page.verifyNavigationItemVisible(product);
                    await page.clickNavigationItem(product);
                    await page.verifyProductHeadingVisible(product);
                });
            }
        });
    }
}); 