class APIUtils {
    apiContext:any;
    loginPayload:any;
    constructor(apiContext:any, loginPayload:String) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }


    async getToken() {
        // Login API

        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload
            })
        // 200, 201
        const loginResponseJSON = await loginResponse.json();
        const token = loginResponseJSON.token;
        console.log(token);
        return token;
    }

    async getOrderId(orderPayload: string) {
        let response = {token: String, orderId:String, message:String};
        response.token = await this.getToken();
        // new order api call
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: orderPayload,
                headers: {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                }
            }
        )
        const orderResponseJSON = await orderResponse.json();
        console.log(orderResponseJSON);
        const orderId = orderResponseJSON.orders[0];
        const message = orderResponseJSON.message;
        response.orderId = orderId;
        response.message = message;

        return response;
    }

}

module.exports = { APIUtils };