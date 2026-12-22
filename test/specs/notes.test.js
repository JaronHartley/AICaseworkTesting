import { expect } from '@wdio/globals'
import loginPage from '../../pageobjects/loginPage.js'
import headerActions from '../../pageobjects/headerActions.js'
import caseNotes from '../../pageobjects/caseNotes.js'

describe('Component 3 - Notes tab', () => {
    before(async () => {
        await loginPage.open()
        await loginPage.loginWithTestAccount()
        await headerActions.ensureActive(headerActions.firstAccount)
    })

    beforeEach(async () => {
        await caseNotes.reopenCase()
    })

    it('adds a new note', async () => {
        await caseNotes.openTab('caseNotes')
        await caseNotes.addNote(caseNotes.caseNote)

        await expect(caseNotes.noteInput).toHaveValue('')
        await expect(caseNotes.note(caseNotes.caseNote)).toBeDisplayed()

        // Reload before the last check, so a note that was never saved fails the test
        await caseNotes.reopenCase()
        await caseNotes.openTab('caseNotes')

        await expect(caseNotes.note(caseNotes.caseNote)).toBeDisplayed()
    })

    // The reopened milestone shows no notes, so this checks the Notes tab
    it('adds a note to a milestone', async () => {
        await caseNotes.openMilestone()
        await caseNotes.addNote(caseNotes.milestoneNote)

        await expect(caseNotes.noteInput).toHaveValue('')
        await expect(caseNotes.note(caseNotes.milestoneNote)).toBeDisplayed()

        // Reload before the last check, so a note that was never saved fails the test
        await caseNotes.savePanel(caseNotes.taskSaveButton)
        await caseNotes.reopenCase()
        await caseNotes.openNotesList('Milestones')

        await expect(caseNotes.note(caseNotes.milestoneNote)).toBeDisplayed()
    })

    it('adds a note to a task', async () => {
        await caseNotes.openTask()
        await caseNotes.addNote(caseNotes.taskNote)

        await expect(caseNotes.noteInput).toHaveValue('')
        await expect(caseNotes.note(caseNotes.taskNote)).toBeDisplayed()

        // Reload before the last check, so a note that was never saved fails the test
        await caseNotes.savePanel(caseNotes.taskSaveButton)
        await caseNotes.reopenCase()
        await caseNotes.openNotesList('Tasks')

        await expect(caseNotes.note(caseNotes.taskNote)).toBeDisplayed()
    })

    it('adds a note to a document', async () => {
        await caseNotes.openDocument()
        await caseNotes.addNote(caseNotes.documentNote)

        await expect(caseNotes.noteInput).toHaveValue('')
        await expect(caseNotes.note(caseNotes.documentNote)).toBeDisplayed()

        // Reload before the last check, so a note that was never saved fails the test
        await caseNotes.reopenCase()
        await caseNotes.openDocument()

        await expect(caseNotes.note(caseNotes.documentNote)).toBeDisplayed()
    })

    it('adds a note to an event', async () => {
        await caseNotes.openEvent()
        await caseNotes.addNote(caseNotes.eventNote)

        await expect(caseNotes.noteInput).toHaveValue('')
        await expect(caseNotes.note(caseNotes.eventNote)).toBeDisplayed()

        // Reload before the last check, so a note that was never saved fails the test
        await caseNotes.savePanel(caseNotes.eventSaveButton)
        await caseNotes.reopenCase()
        await caseNotes.openEvent()

        await expect(caseNotes.note(caseNotes.eventNote)).toBeDisplayed()
    })

    // Search covers the milestone, task, document and event notes, not the case discussion.
    // Uses the note from the milestone test, shown under the default Milestones filter
    it('searches for an existing note', async () => {
        await caseNotes.openTab('caseNotes')
        await expect(caseNotes.note(caseNotes.milestoneNote)).toBeDisplayed()

        await caseNotes.search('no note has this text')
        await expect(caseNotes.note(caseNotes.milestoneNote)).not.toBeDisplayed()

        await caseNotes.search(caseNotes.milestoneNote)
        await expect(caseNotes.note(caseNotes.milestoneNote)).toBeDisplayed()
    })

    // Also uses the note from the milestone test
    it('clears the search text with the clear button', async () => {
        await caseNotes.openTab('caseNotes')
        await caseNotes.search('no note has this text')
        await expect(caseNotes.note(caseNotes.milestoneNote)).not.toBeDisplayed()

        await caseNotes.clearSearch()

        await expect(caseNotes.searchInput).toHaveValue('')
        await expect(caseNotes.note(caseNotes.milestoneNote)).toBeDisplayed()
    })
})
