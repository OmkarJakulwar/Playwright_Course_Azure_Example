const base = require('@playwright/test');

// How to create Custom Fixtures?
// extend the test annotation with base variable later extend it and add the custom fixture wrapped in {customfixture: { Inside this define your features/ methods or anything}} 
// after export this fixture as any name exports.customTest. 
exports.customTest = base.test.extend(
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