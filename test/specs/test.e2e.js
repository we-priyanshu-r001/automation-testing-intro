import { browser, expect }from '@wdio/globals'
import LoginPage from '../pageobjects/login.page'
import SecurePage from '../pageobjects/secure.page'
import HomePage from '../pageobjects/home.page';

let loginpage= new LoginPage();
let securepage = new SecurePage();
let homepage = new HomePage();

const funnyHTMl = `<!DOCTYPE html>
<html>
<body>

<h1 style="background-color: red; color: white; text-align: center; font-family: Comic Sans MS;">
Hello World! (but cooler)
</h1>

<p style="font-size:18px; color:blue; font-family: Courier New;">
  This is a paragraph… and it still doesn’t pay rent.
</p>

<p style="font-size:16px; background-color:yellow; color:black; padding:10px; border:2px dashed green;">
Fun Fact: This website was handcrafted by a sleep-deprived developer fueled on coffee.
</p>

<p style="font-size:14px; color:purple; font-style:italic;">
  Press F12 if you’re nosy
</p>

</body>
</html>
`;

describe('My Search Application', () => {
    it('search', async () => {
        await homepage.open("")
        await homepage.search('Html Compiler')
        await homepage.addHtmlSmart(funnyHTMl)

        await expect( homepage.resultFrame).toBeExisting()


        // await loginpage.login('tomsmith', 'SuperSecretPassword!')
        // await expect(securepage.flashAlert).toBeExisting()
        // await expect(securepage.flashAlert).toHaveText(
        //     expect.stringContaining('You logged into a secure area!')
        // )
        await browser.pause(10000);
    })
})

