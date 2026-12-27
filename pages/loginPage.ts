import { BasePage } from './basePage';
import { Page, expect, Locator } from '@playwright/test';

export class LoginPage extends BasePage {
    readonly userName: Locator;
    readonly button_Next: Locator;
    readonly userEmail: Locator;
    readonly userPassword: Locator;
    readonly button_SignIn: Locator;
    readonly selectCustomer: Locator;
    readonly selectSite: Locator;
    readonly searchSite: Locator;
    readonly clickSite: Locator;
    readonly searchAccount: Locator;
    readonly selectAccount: Locator;
    readonly intercomBannerFrame: Locator;
    readonly doNotShowMeAgainPopUp: Locator;
    readonly exceptionManagementLink: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.userName = page.getByRole('textbox', { name: 'Email or Username*' });
        this.button_Next = page.getByRole('button', { name: 'Next' });
        this.userEmail = page.getByPlaceholder('Email, phone, or Skype');
        this.userPassword = page.getByPlaceholder('Password');
        this.button_SignIn = page.getByRole('button', { name: 'Sign In' });
        this.selectCustomer = page.getByRole('button', { name: 'Select Customer' });
        this.selectSite = page.getByText('Select a Site');
        this.searchSite = page.getByPlaceholder('Search sites...');
        this.clickSite = page.getByRole('option', { name: '056 - Sysco Boston' });
        this.searchAccount = page.getByPlaceholder('Search accounts...');
        this.selectAccount = page.getByRole('button', { name: '056-149561' });
        this.intercomBannerFrame = page.locator('[title="Intercom live chat banner"]');
        this.doNotShowMeAgainPopUp = page.getByRole('button', { name: 'Don’t show me this again' });
        this.exceptionManagementLink = page.getByRole('link', { name: 'Exception Management' });
    }

    async enterUserName(userName: string): Promise<void> {
        await this.userName.fill(userName);
    }
    async clickNextButton(): Promise<void> {
        await this.button_Next.click();
    }
    async enterUserEmail(userEmail: string): Promise<void> {
        await this.userEmail.fill(userEmail);
    }
    async enterPassword(userPassword: string): Promise<void> {
        await this.userPassword.fill(userPassword);
    }
    async clickSignInButton(): Promise<void> {
        await this.button_SignIn.click();
    }
    async clickSelectCustomer(): Promise<void> {
        await this.selectCustomer.click();
    }
    async clickSelectSite(): Promise<void> {
        await this.selectSite.click();
    }
    async enterSite(site: string): Promise<void> {
        await this.searchSite.fill(site);
    }
    async clickSearchSite(): Promise<void> {
        await this.clickSite.click();
    }
    async enterAccount(account: string): Promise<void> {
        await this.searchAccount.fill(account);
    }
    async clickSearchedAccount(): Promise<void> {
        await this.selectAccount.click();
    }
    async openshopCAlinkPopup(): Promise<void> {
        await this.intercomBannerFrame.contentFrame().getByRole('link', { name: 'shop.sysco.ca' }).click();
    }
    async verifySyscoLoginSuccessful(): Promise<void> {
        await expect(this.doNotShowMeAgainPopUp.or(this.exceptionManagementLink)).toBeVisible();
        if (await this.doNotShowMeAgainPopUp.isVisible()) {
            await this.doNotShowMeAgainPopUp.click();
        }
        await expect(this.exceptionManagementLink).toBeVisible();
    }
}