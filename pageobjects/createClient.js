import { $, $$, browser } from '@wdio/globals'

class CreateClient {
    // Unique per run, so a client from an earlier run can never make a test pass
    runId = Date.now()

    maxLengths = { name: 150, address1: 150, address2: 50, city: 75, state: 5, zip: 12, phone: 20, url: 1500 }
    maxPhoneNumbers = 3
    phoneTypes = ['Cell', 'Office', 'Other']

    validClient = {
        name: `AutoTest Valid ${this.runId}`,
        address1: '123 Test Avenue',
        address2: 'Suite 4',
        city: 'Lehi',
        state: 'UT',
        zip: '84043',
        url: 'https://www.example.com'
    }
    validPhones = ['801-555-0100', '801-555-0101', '801-555-0102']

    // One character longer than each field accepts
    tooLongClient = Object.fromEntries(
        Object.entries(this.maxLengths)
            .filter(([field]) => field !== 'phone')
            .map(([field, max]) => [field, 'a'.repeat(max + 1)])
    )
    tooLongPhone = '1'.repeat(this.maxLengths.phone + 1)

    // A single character cannot be unique, so only the dialog closing is checked
    minimumClient = { name: 'A' }
    maximumClient = {
        name: `AutoTest Max ${this.runId} `.padEnd(this.maxLengths.name, 'n'),
        address1: 'a'.repeat(this.maxLengths.address1),
        address2: 'b'.repeat(this.maxLengths.address2),
        city: 'c'.repeat(this.maxLengths.city),
        state: 's'.repeat(this.maxLengths.state),
        zip: '1'.repeat(this.maxLengths.zip),
        url: 'https://example.com/'.padEnd(this.maxLengths.url, 'u')
    }

    specialClient = {
        name: `AutoTest O'Brien & Sons <b>#1</b> Ñandú 🧀 ${this.runId}`,
        address1: '12½ Rue de l\'Église #3 / Bldg. (B)',
        city: "O'Fallon St. Louis-Heights"
    }

    unusualClient = {
        name: `AutoTest 0 null undefined ${this.runId}`,
        city: "St. John's-on-the-Hill",
        zip: 'SW1A 1AA',
        url: 'example.com'
    }
    internationalPhone = '+44 20 7946 0958'

    accentedCity = 'Zürich-Örlikon'
    cityError = 'Only letters, spaces, hyphens, apostrophes, and periods are allowed'
    whitespace = '   '
    invalidPhone = 'abc!@#'
    invalidZip = '!!abc'
    invalidUrl = 'not a url'

    get clientsNavButton() { return $('[data-testid="vert-nav-clients-parties"]') }
    get openDialogButton() { return $('[data-testid="parties-create-button"]') }
    get searchInput() { return $('[data-testid="search-input"]') }
    get nameInput() { return $('[data-testid="party-dialog-name-input"]') }
    get address1Input() { return $('[data-testid="party-dialog-address1-input"]') }
    get address2Input() { return $('[data-testid="party-dialog-address2-input"]') }
    get cityInput() { return $('[data-testid="party-dialog-city-input"]') }
    get stateInput() { return $('[data-testid="party-dialog-state-input"]') }
    get zipInput() { return $('[data-testid="party-dialog-zip-input"]') }
    get urlInput() { return $('[data-testid="party-dialog-url-input"]') }
    get addPhoneButton() { return $('[data-testid="phone-panel-add-button"]') }
    get phoneInputs() { return $$('[data-testid^="phone-panel-number-input-"]') }
    get createButton() { return $('[data-testid="party-dialog-create-button"]') }

    phoneInput(index = 0) {
        return $(`[data-testid="phone-panel-number-input-${index}"]`)
    }

    errorMessage(text) {
        return $(`//*[@role="dialog"]//*[normalize-space(text())="${text}"]`)
    }

    // A row in the clients list. The name must not contain a double quote
    clientRow(name) {
        return $(`//*[@role="row"][.//*[normalize-space(text())="${name}"]]`)
    }

    async openForm() {
        await browser.url('/')
        await this.clientsNavButton.click()
        await this.openDialogButton.click()
        await this.nameInput.waitForDisplayed()
    }

    // Only fills the fields present in the given client
    async fill(client) {
        for (const [field, value] of Object.entries(client)) {
            await this[`${field}Input`].setValue(value)
        }
    }

    // setValue('') is not picked up by the app, so delete with the keyboard
    async clearName() {
        await this.nameInput.click()
        await browser.keys(['Control', 'a'])
        await browser.keys('Backspace')
    }

    // Moves focus away so that field validation runs
    async leaveField() {
        await browser.keys('Tab')
    }

    async enterPhone(number, index = 0, type = 'Cell') {
        await $(`[data-testid="phone-panel-type-combobox-${index}"]`).click()
        await $(`//*[@role="option"][normalize-space(.)="${type}"]`).click()
        await this.phoneInput(index).setValue(number)
    }

    async addMaximumPhones() {
        for (let index = 0; index < this.maxPhoneNumbers; index++) {
            if (index > 0) await this.addPhoneButton.click()
            await this.enterPhone(this.validPhones[index], index, this.phoneTypes[index])
        }
    }

    async submit() {
        await this.createButton.click()
    }

    async search(name) {
        await this.searchInput.setValue(name)
    }
}

export default new CreateClient()
