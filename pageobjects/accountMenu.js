import { $, browser } from '@wdio/globals'

class AccountMenu {
    firstAccount = 'MTECH QA - Scale'
    secondAccount = 'MTECH QA - Growth'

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

export default new AccountMenu()
