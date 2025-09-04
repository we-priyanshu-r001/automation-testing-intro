import Page from '../../vaah-webdriverio/Page.js'
import Selector from '../../vaah-webdriverio/Selector.js';

let Sl = new Selector()
export default class LoginPage extends Page {
    
    constructor(){
        super();
        this.params.page.id = "LI";
        this.params.page.name = "Login";
        this.params.page.path = "";
        this.params.page.url = this.base_url + this.params.page.path;
    }
    
    async checkLoginBtnVisibility(data){
        let loginBtn = await Sl.testid(data.element.login_btn_testid)
        return await expect(loginBtn).toBeDisplayed()
    }

    async login(data){
        let loginBtn = await Sl.testid(data.element.login_btn_testid)
        let emailInput = await Sl.id(data.element.email_input_id)
        let passwordInput = await Sl.id(data.element.password_input_id)

        emailInput.setValue(data.value.username);
        passwordInput.setValue(data.value.password);
        await browser.pause(1000)
        loginBtn.click();
        let err_password_is_incorrect = await Sl.class(data.element.err_password_is_incorrect_class)
        expect(err_password_is_incorrect.getText()).toHaveText("The password that you've entered is incorrect.")
    }

    async open() {
        await browser.maximizeWindow();
        // await Asserts.pauseIfHuman();
        await super.open(this.params.page.url);
    }
}