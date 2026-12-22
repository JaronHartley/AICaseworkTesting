import { $, $$, browser } from '@wdio/globals'

class HeaderActions {
    firstAccount = 'MTECH QA - Scale'
    secondAccount = 'MTECH QA - Growth'
    // Its status is changed to create notifications
    statusCaseName = 'a'

    get menuButton() { return $('[data-testid="menu-account-popover-button"]') }
    // The avatar label holds the account name at every window width
    get activeAccountAvatar() { return $('[data-testid="menu-account-popover-button"] [role="img"]') }
    get popover() { return $('//*[@data-popper-placement][.//*[@data-testid="menu-terms-of-service-link"]]') }
    get settingsButton() { return $('[data-testid="account-control-settings-button"]') }
    get termsOfServiceLink() { return $('[data-testid="menu-terms-of-service-link"]') }
    get privacyPolicyLink() { return $('[data-testid="menu-privacy-policy-link"]') }
    get dataProcessingAgreementLink() { return $('[data-testid="menu-data-processing-agreement-link"]') }
    get documentDialog() { return $('[role="dialog"]') }
    // All three legal documents share this close button
    get documentCloseButton() { return $('[data-testid="login-tos-close"]') }
    get settingsTabList() { return $('[data-testid="account-settings-tab-list"]') }
    get settingsAccountNameInput() { return $('[data-testid="account-info-account-name-input"]') }

    get themeButton() { return $('[data-testid="menu-theme-button"]') }
    get logoutButton() { return $('[data-testid="menu-logout-button"]') }

    get notificationsButton() { return $('[data-testid="menu-notifications-button"]') }
    // The button's tooltip is also a popper, but has no title span
    get notificationsPopover() { return $('//*[@data-popper-placement][.//span[text()="Notifications"]]') }
    get dismissAllButton() { return $('[data-testid="notifications-dismiss-all-button"]') }
    get dismissButtons() { return $$('[data-testid^="notification-dismiss-button-"]') }

    get casesNavButton() { return $('[data-testid="vert-nav-cases"]') }
    // The status dropdown has no data-testid, so find it by its label
    get caseStatusDropdown() { return $('//label[normalize-space(text())="Status"]/ancestor::div[contains(@class,"fui-Field")][1]//button[@role="combobox"]') }
    get caseUpdateButton() { return $('[data-testid="view-edit-case-update-button"]') }

    caseStatusOption(status) {
        return $(`[data-testid="case-status-dropdown-${status}-option"]`)
    }

    statusNotification(caseName, status) {
        return this.notificationsPopover.$(`.//span[contains(.,'The status of case "${caseName}" was changed to ${status}')]`)
    }

    // The other accounts have no data-testid, so find them by name
    otherAccount(name) {
        return this.popover.$(`.//span[text()="${name}"]`)
    }

    async getActiveAccountName() {
        return this.activeAccountAvatar.getAttribute('aria-label')
    }

    async open() {
        if (await this.popover.isDisplayed()) return
        await this.menuButton.click()
        await this.popover.waitForDisplayed()
    }

    async openDocument(link) {
        await this.open()
        await link.click()
        await this.documentDialog.waitForDisplayed()
    }

    async closeDocument() {
        await this.documentCloseButton.click()
        await this.documentDialog.waitForDisplayed({ reverse: true })
    }

    async openSettings() {
        await this.open()
        await this.settingsButton.click()
    }

    // The app sets the theme's background color on the body
    async isDarkMode() {
        const background = await browser.execute(() => getComputedStyle(document.body).backgroundColor)
        const [red, green, blue] = background.match(/\d+/g).map(Number)
        return (red + green + blue) / 3 < 128
    }

    async toggleTheme() {
        const wasDark = await this.isDarkMode()
        await this.themeButton.click()
        await browser.waitUntil(
            async () => await this.isDarkMode() !== wasDark,
            { timeoutMsg: 'The theme did not change' }
        )
    }

    async logout() {
        await this.logoutButton.click()
    }

    async openNotifications() {
        if (await this.notificationsPopover.isDisplayed()) return
        await this.notificationsButton.click()
        await this.notificationsPopover.waitForDisplayed()
    }

    async closeNotifications() {
        await browser.keys('Escape')
        await this.notificationsPopover.waitForDisplayed({ reverse: true })
    }

    // Gives the list time to load before deciding it is empty
    async hasNotifications() {
        return browser.waitUntil(async () => await this.dismissButtons.length > 0, { timeout: 5000 })
            .catch(() => false)
    }

    // Returns the test id of the dismissed notification
    async dismissFirstNotification() {
        const button = (await this.dismissButtons)[0]
        const testId = await button.getAttribute('data-testid')
        await button.click()
        await $(`[data-testid="${testId}"]`).waitForExist({ reverse: true })
        return testId
    }

    async dismissAllNotifications() {
        await this.dismissAllButton.click()
        await browser.waitUntil(
            async () => await this.dismissButtons.length === 0,
            { timeoutMsg: 'Notifications were still listed after Dismiss all' }
        )
    }

    // Switches between New and Active, and returns the status that was saved
    async changeCaseStatus(caseName = this.statusCaseName) {
        await browser.url('/')
        await this.casesNavButton.click()
        await $(`//*[@role="gridcell"]//button[normalize-space(.)="${caseName}"]`).click()
        await this.caseStatusDropdown.waitForDisplayed()

        const status = await this.caseStatusDropdown.getText() === 'Active' ? 'New' : 'Active'
        await this.caseStatusDropdown.click()
        await this.caseStatusOption(status).click()
        await this.caseUpdateButton.waitForEnabled()
        await this.caseUpdateButton.click()
        await $(`//span[normalize-space(.)="Status: ${status}"]`).waitForDisplayed()
        return status
    }

    async ensureActive(name) {
        if (await this.getActiveAccountName() !== name) {
            await this.switchTo(name)
        }
    }

    async switchTo(name) {
        await this.open()
        await this.otherAccount(name).click()
        await browser.waitUntil(
            async () => await this.getActiveAccountName() === name,
            { timeoutMsg: `The active account did not change to "${name}"` }
        )
    }
}

export default new HeaderActions()
