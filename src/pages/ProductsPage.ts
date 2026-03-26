import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage{
    readonly productMap: {[key: string] : Locator};
    readonly removeProductMap: {[key: string] : Locator};
    readonly cartBtn: Locator;
    readonly checkoutBtn: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly pinCode: Locator;
    readonly continueBtn: Locator;
    readonly finishBtn: Locator;
    readonly orderConfirm: Locator;
    readonly backHomeBtn: Locator;
    readonly cartItemName: Locator;
    readonly cartItem: Locator;
    readonly cartItemPrice: string;
    readonly cartItemBadge: Locator;

    

    constructor(page: Page) {
        super(page);
        this.productMap = {
            'Sauce Labs Backpack' : page.locator('#add-to-cart-sauce-labs-backpack'),
            'Sauce Labs Bike Light' : page.locator('#add-to-cart-sauce-labs-bike-light'),
            'Sauce Labs Bolt T-Shirt' : page.locator('#add-to-cart-sauce-labs-bolt-t-shirt'),
            'Sauce Labs Fleece Jacket' : page.locator('#add-to-cart-sauce-labs-fleece-jacket'),
            'Sauce Labs Onesie' : page.locator('#add-to-cart-sauce-labs-onesie'),
            'Test.allTheThings() T-Shirt (Red)' : page.locator('[id="add-to-cart-test.allthethings()-t-shirt-(red)"]')
        };
        this.removeProductMap = {
            'Sauce Labs Backpack' : page.locator('#remove-sauce-labs-backpack'),
            'Sauce Labs Bike Light' : page.locator('#remove-sauce-labs-bike-light'),
            'Sauce Labs Bolt T-Shirt' : page.locator('#remove-sauce-labs-bolt-t-shirt'),
            'Sauce Labs Fleece Jacket' : page.locator('#remove-sauce-labs-fleece-jacket'),
            'Sauce Labs Onesie' : page.locator('#remove-sauce-labs-onesie'),
            'Test.allTheThings() T-Shirt (Red)' : page.locator('[id="remove-test.allthethings()-t-shirt-(red)"]')
        };
        this.cartBtn = page.locator('#shopping_cart_container');
        this.checkoutBtn = page.locator('#checkout');
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.pinCode = page.locator('#postal-code');
        this.continueBtn = page.locator('#continue');
        this.finishBtn = page.locator('#finish');
        this.orderConfirm = page.locator('//h2[@class="complete-header"]');
        this.backHomeBtn = page.locator('#back-to-products');
        this.cartItemName = page.locator('(//div[@class="inventory_item_name"])');
        this.cartItem = page.locator('(//div[@class="inventory_item_description"])');
        this.cartItemPrice = '//div[@class="inventory_item_price"]';
        this.cartItemBadge = page.locator('//span[@class="shopping_cart_badge"]');


    }

    async addProduct(products: string[]) {
        await this.page.waitForLoadState('domcontentloaded');
        for(const product of products) {
            if(this.productMap[product])
                await this.click(this.productMap[product]);
            else
                console.log(`Product ${product} not found`);
        }
        console.log(await this.getText(this.cartItemBadge));
    }

    async clickCartBtn() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.click(this.cartBtn);
    }

    async clickBackHomeBtn() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.click(this.backHomeBtn);
    }

    async removeProduct(products: string[]) {
        await this.page.waitForLoadState('domcontentloaded');
        for(const product of products) {
            if(this.removeProductMap[product])
                await this.click(this.removeProductMap[product]);
            else
                console.log(`Product ${product} not found`);
        }
        console.log(await this.getText(this.cartItemBadge));
    }

    async checkOut(firstName: string, lastName: string, pin: string) {
        await this.page.waitForLoadState('domcontentloaded');
        await this.click(this.checkoutBtn);
        await this.fill(this.firstName, firstName);
        await this.fill(this.lastName, lastName);
        await this.fill(this.pinCode, pin);
        await this.click(this.continueBtn);
        await this.click(this.finishBtn);
    }

    async getProductPrice() {
        await this.page.waitForLoadState('domcontentloaded');
       const productDetails = new Map<string, number>();

        for(let i=0;i< await this.cartItem.count();i++) {
            const prodName = await this.getText(this.cartItem.nth(i).locator('.inventory_item_name'));
            const prodPrice = await this.getText(this.cartItem.nth(i).locator('.inventory_item_price'));
            const value = Number(await prodPrice?.replace("$",""));
            if(prodName && value)
            productDetails.set(prodName, value);
        }
        console.log(productDetails);
        const sortedProd = new Map([...productDetails.entries()]
        .sort((a, b) => a[1] - b[1]));
        console.log(sortedProd);
        
    }

    async getSelProdPrice(products: string[]) {
        await this.page.waitForLoadState('domcontentloaded');
        const productDetails = new Map<string, string>();
        for(let i=0;i< await this.cartItem.count();i++) {
            const prodName = await this.getText(this.cartItem.nth(i)
            .locator('.inventory_item_name'));
            console.log(prodName+' : '+products[i]);
            for(const product of products) {
                if(prodName===product) {
                const prodPrice = await this.getText(this.cartItem.nth(i)
            .locator('.inventory_item_price'));
            if(prodName && prodPrice)
            productDetails.set(prodName, prodPrice);
            }
        }
    }
    console.log(productDetails);

    }

    async getPriceDetails() {
        await this.page.waitForLoadState('domcontentloaded');
        const priceList: Number[] = [];
        
         for(let i=0;i< await this.cartItem.count();i++) {
            const prodPrice = await this.getText(this.cartItem.nth(i)
            .locator('.inventory_item_price'));
            
            if(prodPrice){
                const value = Number(await prodPrice?.replace("$",""));
                priceList.push(value);
            }
            
        }
        priceList.sort((a, b) => a-b);
        console.log(priceList);
    }


}