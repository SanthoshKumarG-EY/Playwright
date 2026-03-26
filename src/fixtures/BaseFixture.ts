import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductsPage';

type Pages = {
    loginPage: LoginPage;
    productPage: ProductPage;
}

export const test = base.extend<Pages>({
    loginPage: async({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    productPage: async({ page }, use) => {
        const productPage = new ProductPage(page);
        await use(productPage);
    },

});

test.afterEach(async ({ page }, testInfo ) => {
    if(testInfo.status !== testInfo.expectedStatus) {
        const screenshot = await page.screenshot();
        await testInfo.attach('Failure screenshot', {
            body: screenshot,
            contentType: 'image/png'
        });
    }
});

export { expect } from '@playwright/test';