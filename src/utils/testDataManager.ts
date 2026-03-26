import loginData from '../../testdata/loginData.json';
import cartData from '../../testdata/cartData.json';

export function getLoginUsers() {
    return loginData.users;
}

export function getCartDetail() {
    return cartData.user;
}

export function getProducts() {
    return cartData.products;
}

export function getRmvProducts() {
    return cartData.removeproducts;
}