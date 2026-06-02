export class ApiUtils {
    public loginPayload;
    public apiContext;

    private LOGIN_REQUEST_URL = "https://rahulshettyacademy.com/api/ecom/auth/login";
    private ORDER_CREATE_REQUEST_URL = "https://rahulshettyacademy.com/api/ecom/order/create-order";

    constructor(apiContext: any, loginPayload: any) {
        this.loginPayload = loginPayload,
            this.apiContext = apiContext
    }

    async GetToken() {
        const loginResponse = await this.apiContext.post(this.LOGIN_REQUEST_URL, { data: this.loginPayload })
        const loginResponseJson = await loginResponse.json();
        return loginResponseJson.token;
    }

    async CreateOrder(orderPayload: any) {
        let response: any = {};
        response.token = await this.GetToken();
        const orderCreationResponse = await this.apiContext.post(this.ORDER_CREATE_REQUEST_URL, {
            data: orderPayload,
            headers: { 'authorization': response.token, 'content-type': 'application/json' }
        })
        const orderCreationResponseJson = await orderCreationResponse.json()
        response.orderId = orderCreationResponseJson.orders[0];
        return response;
    }
}