import Assert from '../../vaah-webdriverio/Assert.js';
import Page from '../../vaah-webdriverio/Page.js'

export default class Login extends Page {
    constructor() {
        super();
        this.params = {
            group: {
                count: null,
                name: null
            }
        }
        this.element = {
            login_btn_testid: 'royal-login-button',
            email_input_id: 'email',
            password_input_id: 'pass',
            err_password_is_incorrect_class: '_9ay7'
        }
        this.params.page = {
            id: "LI",
            name: "Login",
            url : this.base_url,
            title: "Facebook – log in or sign up",
        }
        this.value = {
            username: 'testuser',
            password: 'testpassword',
        }
        this.groups = [
            {
                count: 1,
                name: "UI",
                tests: [
                    {
                        count: 1.1,
                        name: "Verify the URL of the Login Page",
                        expect: "The URL should be: " + this.params.page.url,
                        assert: this.params.page.url
                    },
                    {
                        count: 1.2,
                        name: "Verify the title of the Login Page",
                        expect: "The Title should be: " + 'Facebook – log in or sign up',
                        assert: this.params.page.title
                    },
                    {
                        count: 1.3,
                        
                        name: "Verify the login page is loaded",
                        expect: "The login button is loaded",
                    },
                    {
                        count: 1.4,
                        name: "Verify the login fails when using wrong credentials",
                        expect: "The password that you've entered is incorrect.",
                    },
                ]
            }
        ]
    }
}