import LoginPage from "../pageobjects/Login.page";
import Login from "../data/login"
import Assert from "../../vaah-webdriverio/Assert"

let Page = new LoginPage();
let Data = new Login();
let Asserts =  new Assert();
let input
let params = Data.params;

params.group = Data.groups[0];
describe(Page.groupId(params), () => {

    params.test = Data.groups[0].tests[0];
    it(Page.testId(params), async () => {
        input = Data.groups[0].tests[0];
        await Page.open();
        await Asserts.pageUrl(input.assert)
    })

    params.test = Data.groups[0].tests[1];
    it(Page.testId(params), async () => {
        input = Data.groups[0].tests[1];
        await Page.open();
        await Asserts.pageTitle(input.assert)
    })

    params.test = Data.groups[0].tests[2];
    it(Page.testId(params), async () => {
        input = Data.groups[0].tests[2];
        await Page.open();
        await Page.checkLoginBtnVisibility(Data)
    })

    params.test = Data.groups[0].tests[3];
    it(Page.testId(params), async () => {
        input = Data.groups[0].tests[3];
        await Page.open();
        await Page.login(Data)
    })
})

