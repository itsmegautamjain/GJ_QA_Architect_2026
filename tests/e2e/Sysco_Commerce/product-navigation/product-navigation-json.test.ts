import { test, expect } from '@playwright/test';
import products from '../../../../data/product-navigation/product-navigation.json';

test.describe('Product Navigation Test Suite - via json file', async () => {

    test.use({ storageState: 'playwright/.auth/SyscoUser.json' });

    test.beforeEach('Login to Sysco application', async ({ page }) => {
        await page.goto('https://shop.sysco.com');
        await page.getByRole('button', { name: 'Select Customer' }).click();
        await page.getByText('Select a Site').click();
        await page.getByPlaceholder('Search sites...').fill('056');
        await page.getByRole('option', { name: '056 - Sysco Boston' }).click();
        await page.getByPlaceholder('Search accounts...').fill('149561');
        await page.getByRole('button', { name: '056-149561' }).click();
        const popUp = page.getByRole('button', { name: 'Don’t show me this again' });
        const exceptionManagementLink = page.getByRole('link', { name: 'Exception Management' });
        await expect(popUp.or(exceptionManagementLink)).toBeVisible();
        if (await popUp.isVisible()) {
            await popUp.click();
        }
        await expect(exceptionManagementLink).toBeVisible();
    });

    test('Navigate to a product via navigation menu - via json', async ({ page }) => {
        let productCategory = products.produceCategory;
        let productSemiCategory = products.subProduceCategory.subcategory1.name;
        const productToNavigate = products.subProduceCategory.subcategory1.product[0];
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

    for (const prod of products.subProduceCategory.subcategory1.product) {
        test(`Navigate to a product via navigation menu - via json for ${prod}`, async ({ page }) => {
            let productCategory = products.produceCategory;
            let productSemiCategory = products.subProduceCategory.subcategory1.name;
            const productToNavigate = prod;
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
    }
}); 