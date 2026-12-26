import { test as base } from '../fixtures/stateFixtures';
import { LoginPage } from '../pages/loginPage';

type SyscoPages = {
    syscoLoginPageAuthenticated : LoginPage;
    syscoLoginPageUnauthenticated : LoginPage;
}

export const test = base.extend<SyscoPages>({
    syscoLoginPageAuthenticated: async ({syscoAuthUserPage}, use) => {
       await use(new LoginPage(syscoAuthUserPage));
    },

    syscoLoginPageUnauthenticated: async ({page}, use) => {
        await use(new LoginPage(page));
    }
});