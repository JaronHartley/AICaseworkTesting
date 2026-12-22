import { $, browser, expect } from '@wdio/globals'
import loginPage from '../../pageobjects/loginPage.js'
import headerActions from '../../pageobjects/headerActions.js'

// The tests run in order: everything on the first account, switch, then repeat
describe('Component 2 - Header action buttons', () => {
    before(async () => {
        await loginPage.open()
        await loginPage.loginWithTestAccount()
        await headerActions.ensureActive(headerActions.firstAccount)
    })

    it('opens the menu from the active account', async () => {
        await headerActions.open()

        await expect(headerActions.popover).toHaveText(expect.stringContaining(headerActions.firstAccount))
        await expect(headerActions.otherAccount(headerActions.secondAccount)).toBeDisplayed()
    })

    it(`opens the Terms of Service on ${headerActions.firstAccount}`, async () => {
        await headerActions.openDocument(headerActions.termsOfServiceLink)

        await expect(headerActions.documentDialog).toHaveText(expect.stringContaining('Terms of Service'))

        await headerActions.closeDocument()
    })

    it(`opens the Privacy Policy on ${headerActions.firstAccount}`, async () => {
        await headerActions.openDocument(headerActions.privacyPolicyLink)

        await expect(headerActions.documentDialog).toHaveText(expect.stringContaining('Privacy Policy'))

        await headerActions.closeDocument()
    })

    it(`opens the Data Processing Agreement on ${headerActions.firstAccount}`, async () => {
        await headerActions.openDocument(headerActions.dataProcessingAgreementLink)

        await expect(headerActions.documentDialog).toHaveText(expect.stringContaining('Data Processing Agreement'))

        await headerActions.closeDocument()
    })

    it(`opens the account settings on ${headerActions.firstAccount}`, async () => {
        await headerActions.openSettings()

        await expect(browser).toHaveUrl(expect.stringContaining('/account/settings'))
        await expect(headerActions.settingsTabList).toBeDisplayed()
        await expect(headerActions.settingsAccountNameInput).toHaveValue(headerActions.firstAccount)
    })

    it(`switches to ${headerActions.secondAccount}`, async () => {
        await headerActions.switchTo(headerActions.secondAccount)
        await headerActions.open()

        await expect(headerActions.popover).toHaveText(expect.stringContaining(headerActions.secondAccount))
        await expect(headerActions.otherAccount(headerActions.firstAccount)).toBeDisplayed()
    })

    it(`opens the Terms of Service on ${headerActions.secondAccount}`, async () => {
        await headerActions.openDocument(headerActions.termsOfServiceLink)

        await expect(headerActions.documentDialog).toHaveText(expect.stringContaining('Terms of Service'))

        await headerActions.closeDocument()
    })

    it(`opens the Privacy Policy on ${headerActions.secondAccount}`, async () => {
        await headerActions.openDocument(headerActions.privacyPolicyLink)

        await expect(headerActions.documentDialog).toHaveText(expect.stringContaining('Privacy Policy'))

        await headerActions.closeDocument()
    })

    it(`opens the Data Processing Agreement on ${headerActions.secondAccount}`, async () => {
        await headerActions.openDocument(headerActions.dataProcessingAgreementLink)

        await expect(headerActions.documentDialog).toHaveText(expect.stringContaining('Data Processing Agreement'))

        await headerActions.closeDocument()
    })

    // This account has no Settings button, unlike the first one
    it(`has no account settings on ${headerActions.secondAccount}`, async () => {
        await headerActions.open()

        await expect(headerActions.settingsButton).not.toExist()
    })

    it(`switches back to ${headerActions.firstAccount}`, async () => {
        await headerActions.switchTo(headerActions.firstAccount)

        await expect(headerActions.activeAccountAvatar).toHaveAttribute('aria-label', headerActions.firstAccount)
    })

    // Dismissed notifications cannot be restored
    it('dismisses an individual notification', async () => {
        await headerActions.openNotifications()
        // An earlier run may have dismissed everything
        if (!await headerActions.hasNotifications()) {
            await headerActions.changeCaseStatus()
            await browser.refresh()
            await headerActions.openNotifications()
            await expect(await headerActions.hasNotifications()).toBe(true)
        }

        const testId = await headerActions.dismissFirstNotification()

        // Check that it stays dismissed
        await browser.refresh()
        await headerActions.openNotifications()
        await headerActions.hasNotifications()
        await expect($(`[data-testid="${testId}"]`)).not.toExist()
    })

    it('dismisses all notifications', async () => {
        await headerActions.openNotifications()
        if (!await headerActions.hasNotifications()) {
            await headerActions.changeCaseStatus()
            await browser.refresh()
            await headerActions.openNotifications()
            await expect(await headerActions.hasNotifications()).toBe(true)
        }

        await headerActions.dismissAllNotifications()

        await browser.refresh()
        await headerActions.openNotifications()
        await expect(await headerActions.hasNotifications()).toBe(false)
    })

    it('shows a new notification after a case status change and a refresh', async () => {
        const status = await headerActions.changeCaseStatus()

        await browser.refresh()
        await headerActions.openNotifications()

        await expect(headerActions.statusNotification(headerActions.statusCaseName, status)).toBeDisplayed()

        await headerActions.closeNotifications()
    })

    it('switches to dark mode and back', async () => {
        await expect(await headerActions.isDarkMode()).toBe(false)

        await headerActions.toggleTheme()
        await expect(await headerActions.isDarkMode()).toBe(true)

        await headerActions.toggleTheme()
        await expect(await headerActions.isDarkMode()).toBe(false)
    })

    it('logs out and back in', async () => {
        await headerActions.logout()

        await expect(loginPage.usernameInput).toBeDisplayed()
        await expect(headerActions.menuButton).not.toExist()

        await loginPage.loginWithTestAccount()

        await expect(headerActions.menuButton).toBeDisplayed()
    })
})
