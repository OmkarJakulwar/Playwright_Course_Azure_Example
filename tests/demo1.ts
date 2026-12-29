import { expect, type Locator, type Page } from '@playwright/test';
let message1 : string = "Banana";
message1 = "Great";
console.log(message1);


let phoneNumber1 : number = 78495483090;
console.log(phoneNumber1);


let numberArray : number[] = [1,2,3,4,5];
console.log(numberArray);

let fruits2 : string[] = ["Apple", "Banana"];
console.log(fruits2);

let data: any = "this is types of any datatype";
data = 46;
console.log(data);

let isActive1 = true;
console.log(isActive1);

let user1: {name:string, age:number, location:string} = {name:"omkar",age:35, location:"Delhi"};
user1.location= "Ireland";
console.log(user1);

function add1(a:number,b:number) : number {
    return a+b;
}
const adding = add1(3,4)
console.log(adding);


class CartPage {
    page: Page;
    cartProducts: Locator;
    checkoutButton: Locator;
    paymentTitleVisible: Locator;
    constructor(page: Page) {
        this.page = page;
        this.cartProducts = this.page.locator("div li").first(); // error
        this.checkoutButton = this.page.locator('button[type="button"]').nth(1);
        this.paymentTitleVisible = this.page.locator(".payment__title").first();
    }
}