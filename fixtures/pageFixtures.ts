import { test as base } from '../fixtures/stateFixtures';
import { LoginPage } from '../pages/loginPage';
import { NavigationHomePage } from '../pages/navigationHomePage';

type Pages = {
    syscoLoginPageAuthenticated: LoginPage;
    syscoLoginPageUnauthenticated: LoginPage;
    syscoNavigationHomePage: NavigationHomePage;
}

export const test = base.extend<Pages>({
    syscoLoginPageAuthenticated: async ({ syscoAuthUserPage }, use) => {
        const syscoLoginPage = new LoginPage(syscoAuthUserPage);
        await syscoLoginPage.clickSelectCustomer();
        await syscoLoginPage.clickSelectSite();
        await syscoLoginPage.enterSite('056');
        await syscoLoginPage.clickSearchSite();
        await syscoLoginPage.enterAccount(`149561`);
        await syscoLoginPage.clickSearchedAccount();
        await syscoLoginPage.verifySyscoLoginSuccessful();
        await use(syscoLoginPage);
    },

    syscoLoginPageUnauthenticated: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    syscoNavigationHomePage: async({syscoAuthUserPage}, use) => {
        await use(new NavigationHomePage(syscoAuthUserPage));
    }
});