import { expect } from '@wdio/globals'
import loginPage from '../../pageobjects/loginPage.js'
import headerActions from '../../pageobjects/headerActions.js'
import createClient from '../../pageobjects/createClient.js'

describe('Component 4 - Create Client button', () => {
    before(async () => {
        await loginPage.open()
        await loginPage.loginWithTestAccount()
        await headerActions.ensureActive(headerActions.firstAccount)
    })

    beforeEach(async () => {
        await createClient.openForm()
    })

    // Positive
    it('creates a client with every box filled', async () => {
        await createClient.fill(createClient.validClient)
        await createClient.addMaximumPhones()
        await createClient.submit()

        await expect(createClient.nameInput).not.toBeDisplayed()
        await createClient.search(createClient.validClient.name)
        await expect(createClient.clientRow(createClient.validClient.name)).toBeDisplayed()
        await expect(createClient.clientRow(createClient.validClient.name))
            .toHaveText(expect.stringContaining(createClient.validClient.city))
    })

    // Negative
    it('disables Create when the form is empty', async () => {
        await expect(createClient.createButton).toBeDisabled()
    })

    it('disables Create when only the optional boxes are filled', async () => {
        await createClient.fill({ ...createClient.validClient, name: '' })

        await expect(createClient.createButton).toBeDisabled()
    })

    // Boundary: lengths
    it('cuts off input past the maximum length of each box', async () => {
        await createClient.fill(createClient.tooLongClient)
        await createClient.enterPhone(createClient.tooLongPhone)

        await expect(createClient.nameInput).toHaveValue('a'.repeat(createClient.maxLengths.name))
        await expect(createClient.address1Input).toHaveValue('a'.repeat(createClient.maxLengths.address1))
        await expect(createClient.address2Input).toHaveValue('a'.repeat(createClient.maxLengths.address2))
        await expect(createClient.cityInput).toHaveValue('a'.repeat(createClient.maxLengths.city))
        await expect(createClient.stateInput).toHaveValue('a'.repeat(createClient.maxLengths.state))
        await expect(createClient.zipInput).toHaveValue('a'.repeat(createClient.maxLengths.zip))
        await expect(createClient.urlInput).toHaveValue('a'.repeat(createClient.maxLengths.url))
        await expect(createClient.phoneInput()).toHaveValue('1'.repeat(createClient.maxLengths.phone))
    })

    it('creates a client with a one character name', async () => {
        await createClient.fill(createClient.minimumClient)
        await createClient.submit()

        await expect(createClient.nameInput).not.toBeDisplayed()
    })

    it('creates a client with every box at its maximum length', async () => {
        await createClient.fill(createClient.maximumClient)
        await createClient.submit()

        await expect(createClient.nameInput).not.toBeDisplayed()
        await createClient.search(createClient.maximumClient.name)
        await expect(createClient.clientRow(createClient.maximumClient.name)).toBeDisplayed()
    })

    // Boundary: special characters
    it('keeps special characters as typed', async () => {
        await createClient.fill(createClient.specialClient)
        await createClient.submit()

        await expect(createClient.nameInput).not.toBeDisplayed()
        await createClient.search(createClient.specialClient.name)
        await expect(createClient.clientRow(createClient.specialClient.name)).toBeDisplayed()
    })

    it('accepts accented letters in the city', async () => {
        await createClient.fill({ ...createClient.minimumClient, city: createClient.accentedCity })
        await createClient.leaveField()

        await expect(createClient.errorMessage(createClient.cityError)).not.toBeDisplayed()
        await expect(createClient.createButton).toBeEnabled()
    })

    // Boundary: empty strings and whitespace
    it('disables Create when the name is cleared', async () => {
        await createClient.fill(createClient.minimumClient)
        await createClient.clearName()

        await expect(createClient.createButton).toBeDisabled()
    })

    it('disables Create when the name is only spaces', async () => {
        await createClient.fill({ name: createClient.whitespace })
        await createClient.leaveField()

        await expect(createClient.createButton).toBeDisabled()
    })

    // Boundary: invalid formats
    it('rejects letters and symbols in a phone number', async () => {
        await createClient.fill(createClient.minimumClient)
        await createClient.enterPhone(createClient.invalidPhone)
        await createClient.leaveField()

        await expect(createClient.errorMessage('Invalid phone number')).toBeDisplayed()
        await expect(createClient.createButton).toBeDisabled()
    })

    it('rejects symbols in the zip code', async () => {
        await createClient.fill({ ...createClient.minimumClient, zip: createClient.invalidZip })
        await createClient.leaveField()

        await expect(createClient.errorMessage('Only letters, numbers, spaces, and hyphens are allowed')).toBeDisplayed()
        await expect(createClient.createButton).toBeDisabled()
    })

    it('rejects an invalid url', async () => {
        await createClient.fill({ ...createClient.minimumClient, url: createClient.invalidUrl })
        await createClient.leaveField()

        await expect(createClient.createButton).toBeDisabled()
    })

    // Boundary: unexpected but valid
    it('accepts unusual but valid input', async () => {
        await createClient.fill(createClient.unusualClient)
        await createClient.enterPhone(createClient.internationalPhone)
        await createClient.submit()

        await expect(createClient.nameInput).not.toBeDisplayed()
        await createClient.search(createClient.unusualClient.name)
        await expect(createClient.clientRow(createClient.unusualClient.name)).toBeDisplayed()
    })

    // Boundary: phone numbers. Creating with all of them is covered by the positive test
    it('allows no more than the maximum number of phone numbers', async () => {
        await createClient.addMaximumPhones()

        await expect(createClient.phoneInputs).toBeElementsArrayOfSize(createClient.maxPhoneNumbers)
        await expect(createClient.addPhoneButton).not.toExist()
    })
})
