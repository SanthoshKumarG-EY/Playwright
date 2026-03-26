import {test, expect} from '../src/fixtures/BaseFixture';
import { getCartDetail, getRmvProducts, getProducts } from "../src/utils/testDataManager";
import { ENV } from '../src/utils/configEnv';

const getCart = getCartDetail();
const getProd = getProducts();
const rmvProd = getRmvProducts();

test('Cart Purchase', async ({loginPage, productPage}) => {
    await loginPage.login(ENV.username, ENV.password);
    await productPage.addProduct(getCart.products);
    await productPage.clickCartBtn();
    for(let i=0;i<getCart.products.length;i++) {
        await expect(productPage.cartItemName.nth(i)).toHaveText(getCart.products[i]);
    }
    await expect(productPage.cartItemName).toHaveCount(getCart.products.length);
    await productPage.checkOut(getCart.username, getCart.username, getCart.pin);
    await expect(productPage.orderConfirm).toHaveText(getCart.textVal);
    //await expect(productPage.orderConfirm).toHaveText("test");
    await productPage.clickBackHomeBtn();
    await loginPage.logout();
});

test('Remove product', async({loginPage, productPage}) => {
    await loginPage.login(ENV.username, ENV.password);
    await productPage.addProduct(getProd);
    await productPage.removeProduct(rmvProd);
    expect(Number(await productPage.getText(productPage.cartItemBadge)))
    .toBe((getProd.length-rmvProd.length));
    await productPage.clickCartBtn();
    
})

test('Products Price', async ({loginPage, productPage}) => {
    await loginPage.login(ENV.username, ENV.password);
    await productPage.getProductPrice();
});

test('Selective products price', async({loginPage, productPage}) => {
    await loginPage.login(ENV.username, ENV.password);
    await productPage.getSelProdPrice(getProd);
});

test('Get price list', async ({loginPage, productPage}) => {
    await loginPage.login(ENV.username, ENV.password);
    await productPage.getPriceDetails();
});