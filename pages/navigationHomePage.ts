import { BasePage } from './basePage';
import { Page, expect, Locator } from '@playwright/test';

export class NavigationHomePage extends BasePage {
    readonly productsNavigationTrigger: Locator;
    readonly bakeryBreadLink: Locator;
    readonly breadLink: Locator;
    readonly flatBreadLink: Locator;

    constructor(page: Page) {
        super(page);
        this.productsNavigationTrigger = page.getByTestId('nav-products-trigger');
        this.bakeryBreadLink = this.getNavigationItem('Bakery & Bread')
            .getByRole('link', { name: 'Bakery & Bread' });
        this.breadLink = this.getNavigationItem('Bread')
            .getByRole('link', { name: 'Bread' });
        this.flatBreadLink = this.getNavigationItem('Flat Breads')
            .getByRole('link', { name: 'Flat Breads' });
    }

    async verifyProductsNavigationEnabled(): Promise<void> {
        await expect(this.productsNavigationTrigger).toBeEnabled();
    }

    async clickProductsNavigation(): Promise<void> {
        await this.productsNavigationTrigger.click();
    }

    async verifyBakeryBreadVisible(): Promise<void> {
        await expect(this.bakeryBreadLink).toBeVisible();
    }

    async hoverBakeryBread(): Promise<void> {
        await this.bakeryBreadLink.hover();
    }

    async verifyBreadVisible(): Promise<void> {
        await expect(this.breadLink).toBeVisible();
    }

    async hoverBread(): Promise<void> {
        await this.breadLink.hover();
    }

    async verifyFlatBreadVisible(): Promise<void> {
        await expect(this.flatBreadLink).toBeVisible();
    }

    async clickFlatBread(): Promise<void> {
        await this.flatBreadLink.click();
    }

    async verifyFlatBreadsHeadingVisible(): Promise<void> {
        await this.verifyProductHeadingVisible('Flat Breads');
    }

    async verifyNavigationItemVisible(name: string): Promise<void> {
        await expect(this.getNavigationItem(name)).toBeVisible();
    }

    async hoverNavigationItem(name: string): Promise<void> {
        await this.getNavigationItem(name).hover();
    }

    async clickNavigationItem(name: string): Promise<void> {
        await this.getNavigationItem(name).click();
    }

    async verifyProductHeadingVisible(name: string): Promise<void> {
        await expect(this.page.getByRole('heading', { name })).toBeVisible();
    }

    private getNavigationItem(name: string): Locator {
        const normalizedName = name.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '');
        return this.page.getByTestId(`nav-list-item-syy_cust_tax_${normalizedName}`);
    }
}