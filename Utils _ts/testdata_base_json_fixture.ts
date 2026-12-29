import { test as baseTest } from '@playwright/test';
// How to create Custom Fixtures?
// extend the test annotation with base variable later extend it and add the custom fixture wrapped in {customfixture: { Inside this define your features/ methods or anything}} 
// after export this fixture as any name exports.customTest. 

// interface is a way to define the shape of an object. It allows you to specify the properties and 
// their types that an object should have. In this case, we are defining an interface called TestDataForOrders that describes the 
// structure of the test data for orders. It includes properties such as productName, userName, password, cardNumber, expiryMonth, expiryDate, cvv, nameOnCard, coupon, countryCode, and countryName, all of which are of type string. This interface can be used to ensure that any object representing test data for orders adheres to this defined structure.
interface TestDataForOrders {
    productName: string,
    userName: string,
    password: string,
    cardNumber: string,
    expiryMonth: string,
    expiryDate: string,
    cvv: string,
    nameOnCard: string,
    coupon: string,
    countryCode: string,
    countryName: string
};

export const customTest = baseTest.extend<{ testDataForOrders: TestDataForOrders }>(
    {
        testDataForOrders: {
            productName: "ZARA COAT 3",
            userName: "omkarjakulwar95@gmail.com",
            password: "Omkar@1234",
            cardNumber: "2207889744578879",
            expiryMonth: "10",
            expiryDate: "29",
            cvv: "452",
            nameOnCard: "Omi Jack",
            coupon: "rahulshettyacademy",
            countryCode: "ind",
            countryName: " India"
        }
    }

)