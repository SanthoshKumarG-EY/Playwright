import {Locator, Page} from '@playwright/test'
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    readonly username: Locator;
    readonly password: Locator;
    readonly loginBtn: Locator;
    readonly swagLabs: Locator;
    readonly error: Locator;
    readonly optBtn: Locator;
    readonly logoutBtn: Locator;


    constructor(page: Page) {
        super(page);
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginBtn = page.locator('#login-button');
        this.swagLabs = page.locator('(//div[text()="Swag Labs"])');
        this.error = page.locator('(//h3[@data-test="error"])');
        this.optBtn = page.locator('#react-burger-menu-btn');
        this.logoutBtn = page.locator('#logout_sidebar_link');
    }

    async login(username: string, password: string) {
        await this.page.goto('/');
        await this.page.waitForLoadState('domcontentloaded');
        await this.fill(this.username, username);
        await this.fill(this.password, password);
        await this.click(this.loginBtn);
    }

    async logout() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.click(this.optBtn);
        await this.logoutBtn.waitFor({state: 'visible'});
        await this.click(this.logoutBtn);
    }
}