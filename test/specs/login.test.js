import { browser, expect } from '@wdio/globals'
import loginPage from '../../pageobjects/loginPage.js'

describe('Component 1 - Login page', () => {
    beforeEach(async () => {
        await loginPage.open()
    })

    it('disables Login when both fields are empty', async () => {
        await expect(loginPage.loginButton).toBeDisabled()
    })

    it('disables Login when only the username is filled', async () => {
        await loginPage.usernameInput.setValue('invalidUser')

        await expect(loginPage.loginButton).toBeDisabled()
    })

    it('disables Login when only the password is filled', async () => {
        await loginPage.passwordInput.setValue('invalidPassword')

        await expect(loginPage.loginButton).toBeDisabled()
    })

    it('shows an error for invalid credentials', async () => {
        // A username that does not exist, so no real account can get locked out
        await loginPage.login('invalidUser', 'invalidPassword')

        await expect(loginPage.errorMessage).toHaveText('The username or password you entered is incorrect.')
        await expect(loginPage.usernameInput).toBeDisplayed()
        await expect(loginPage.passwordInput).toBeDisplayed()
    })

    it('opens and closes the Terms of Service', async () => {
        await loginPage.clickTermsOfService()

        await expect(loginPage.termsOfServiceDialog).toBeDisplayed()
        await expect(loginPage.termsOfServiceDialog).toHaveText(expect.stringContaining('Terms of Service'))

        await loginPage.closeTermsOfService()

        await expect(loginPage.termsOfServiceDialog).not.toBeDisplayed()
    })

    it('opens the forgot password form', async () => {
        await loginPage.clickForgotPassword()

        await expect(loginPage.resetUsernameInput).toBeDisplayed()
        await expect(loginPage.sendResetCodeButton).toBeDisplayed()
        await expect(loginPage.passwordInput).not.toExist()
    })

    // Keep this test last: it leaves the browser logged in
    it('logs in with valid credentials', async function () {
        if (!loginPage.hasTestAccount) this.skip()

        await loginPage.loginWithTestAccount()

        await expect(loginPage.accountMenuButton).toBeDisplayed()
        await expect(loginPage.caseSearchInput).toBeDisplayed()
        await expect(loginPage.passwordInput).not.toExist()
    })
})
