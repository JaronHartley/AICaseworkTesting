import { browser, expect } from '@wdio/globals'
import loginPage from '../../pageobjects/loginPage.js'
import accountMenu from '../../pageobjects/accountMenu.js'

// The tests run in order: everything on the first account, switch, then repeat
describe('Component 2 - Account switch button', () => {
    before(async () => {
        await loginPage.open()
        await loginPage.loginWithTestAccount()
        await accountMenu.ensureActive(accountMenu.firstAccount)
    })

    it('opens the menu from the active account', async () => {
        await accountMenu.open()

        await expect(accountMenu.popover).toHaveText(expect.stringContaining(accountMenu.firstAccount))
        await expect(accountMenu.otherAccount(accountMenu.secondAccount)).toBeDisplayed()
    })

    it(`opens the Terms of Service on ${accountMenu.firstAccount}`, async () => {
        await accountMenu.openDocument(accountMenu.termsOfServiceLink)

        await expect(accountMenu.documentDialog).toHaveText(expect.stringContaining('Terms of Service'))

        await accountMenu.closeDocument()
    })

    it(`opens the Privacy Policy on ${accountMenu.firstAccount}`, async () => {
        await accountMenu.openDocument(accountMenu.privacyPolicyLink)

        await expect(accountMenu.documentDialog).toHaveText(expect.stringContaining('Privacy Policy'))

        await accountMenu.closeDocument()
    })

    it(`opens the Data Processing Agreement on ${accountMenu.firstAccount}`, async () => {
        await accountMenu.openDocument(accountMenu.dataProcessingAgreementLink)

        await expect(accountMenu.documentDialog).toHaveText(expect.stringContaining('Data Processing Agreement'))

        await accountMenu.closeDocument()
    })

    it(`opens the account settings on ${accountMenu.firstAccount}`, async () => {
        await accountMenu.openSettings()

        await expect(browser).toHaveUrl(expect.stringContaining('/account/settings'))
        await expect(accountMenu.settingsTabList).toBeDisplayed()
        await expect(accountMenu.settingsAccountNameInput).toHaveValue(accountMenu.firstAccount)
    })

    it(`switches to ${accountMenu.secondAccount}`, async () => {
        await accountMenu.switchTo(accountMenu.secondAccount)
        await accountMenu.open()

        await expect(accountMenu.popover).toHaveText(expect.stringContaining(accountMenu.secondAccount))
        await expect(accountMenu.otherAccount(accountMenu.firstAccount)).toBeDisplayed()
    })

    it(`opens the Terms of Service on ${accountMenu.secondAccount}`, async () => {
        await accountMenu.openDocument(accountMenu.termsOfServiceLink)

        await expect(accountMenu.documentDialog).toHaveText(expect.stringContaining('Terms of Service'))

        await accountMenu.closeDocument()
    })

    it(`opens the Privacy Policy on ${accountMenu.secondAccount}`, async () => {
        await accountMenu.openDocument(accountMenu.privacyPolicyLink)

        await expect(accountMenu.documentDialog).toHaveText(expect.stringContaining('Privacy Policy'))

        await accountMenu.closeDocument()
    })

    it(`opens the Data Processing Agreement on ${accountMenu.secondAccount}`, async () => {
        await accountMenu.openDocument(accountMenu.dataProcessingAgreementLink)

        await expect(accountMenu.documentDialog).toHaveText(expect.stringContaining('Data Processing Agreement'))

        await accountMenu.closeDocument()
    })

    // This account has no Settings button, unlike the first one
    it(`has no account settings on ${accountMenu.secondAccount}`, async () => {
        await accountMenu.open()

        await expect(accountMenu.settingsButton).not.toExist()
    })

    it(`switches back to ${accountMenu.firstAccount}`, async () => {
        await accountMenu.switchTo(accountMenu.firstAccount)

        await expect(accountMenu.activeAccountAvatar).toHaveAttribute('aria-label', accountMenu.firstAccount)
    })
})
