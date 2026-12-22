import { $, browser } from '@wdio/globals'
import { username, password } from '../credentials.js'

class LoginPage {
    get logo() { return $('[data-testid="app-logo"]') }
    get usernameInput() { return $('[data-testid="login-username"]') }
    get passwordInput() { return $('[data-testid="login-password"]') }
    get loginButton() { return $('[data-testid="login-submit"]') }
    get errorMessage() { return $('[data-testid="login-error-text"]') }
    // Only shown once logged in
    get accountMenuButton() { return $('[data-testid="menu-account-popover-button"]') }
    get caseSearchInput() { return $('[data-testid="search-input"]') }
    get forgotPasswordLink() { return $('[data-testid="login-forgot-password-link"]') }
    get termsOfServiceLink() { return $('[data-testid="login-terms-of-service-link"]') }
    get termsOfServiceDialog() { return $('[role="dialog"]') }
    get termsOfServiceCloseButton() { return $('[data-testid="login-tos-close"]') }
    get resetUsernameInput() { return $('[data-testid="login-reset-request-username"]') }
    get sendResetCodeButton() { return $('[data-testid="login-reset-request-submit"]') }

    async open() {
        // The app remembers the current view (e.g. Forgot Password) across reloads,
        // and clearing localStorage is undone on unload, so start a fresh session
        await browser.reloadSession()
        await browser.maximizeWindow()
        await browser.url('/')
        await this.usernameInput.waitForDisplayed()
    }

    async enterCredentials(username, password) {
        await this.usernameInput.setValue(username)
        await this.passwordInput.setValue(password, { mask: true })
    }

    async login(username, password) {
        await this.enterCredentials(username, password)
        await this.loginButton.waitForEnabled()
        await this.loginButton.click()

        // An error message counts as an answer, so invalid logins are not refreshed
        const answered = await browser.waitUntil(
            async () => await this.accountMenuButton.isDisplayed() || await this.errorMessage.isDisplayed(),
            { timeout: 5000 }
        ).catch(() => false)

        if (!answered) {
            await browser.refresh()
        }
    }

    // Logging in can take longer than the default 10s timeout
    async waitForLoggedIn() {
        await this.accountMenuButton.waitForDisplayed({ timeout: 30000 })
    }

    get hasTestAccount() { return Boolean(username && password) }

    async loginWithTestAccount() {
        await this.login(username, password)
        await this.waitForLoggedIn()
    }

    async clickForgotPassword() {
        await this.forgotPasswordLink.click()
    }

    async clickTermsOfService() {
        await this.termsOfServiceLink.click()
    }

    async closeTermsOfService() {
        await this.termsOfServiceCloseButton.click()
    }
}

export default new LoginPage()
