export class EventHubUtils {
    public apiContext;

    private loginPayload = {"email":"aryas@test.com","password":"Aryas@123"}

    private LOGIN_REQUEST_URL = "https://api.eventhub.rahulshettyacademy.com/api/auth/login";

    constructor(apiContext: any) { this.apiContext = apiContext }

    async GetToken() {
        const loginResponse = await this.apiContext.post(this.LOGIN_REQUEST_URL, { data: this.loginPayload })
        const loginResponseJson = await loginResponse.json();
        return loginResponseJson.token;
    }
}