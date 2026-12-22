import { fileURLToPath } from 'node:url'
import { $, $$, browser } from '@wdio/globals'

class CaseNotes {
    caseName = 'Event specific case'
    documentPath = fileURLToPath(new URL('../test/data/automationDocument.txt', import.meta.url))

    // Unique per run, so an old note can never make a test pass
    runId = Date.now()
    caseNote = `Automation case note ${this.runId}`
    milestoneNote = `Automation milestone note ${this.runId}`
    taskNote = `Automation task note ${this.runId}`
    documentNote = `Automation document note ${this.runId}`
    eventNote = `Automation event note ${this.runId}`

    get casesNavButton() { return $('[data-testid="vert-nav-cases"]') }
    get noteInput() { return $('[data-testid="case-note-input"]') }
    get addNoteButton() { return $('[data-testid="case-note-add-button"]') }
    get searchInput() { return $('[data-testid="search-input"]') }

    // Has no data-testid, so find it inside the search box
    get clearSearchButton() { return $('//input[@data-testid="search-input"]/following-sibling::span//button') }

    // Milestone, task and event panels share this tab
    get discussionTab() { return $('button[role="tab"][value="Discussion"]') }
    get documentNotesTab() { return $('[data-testid="document-drawer-tab-notes"]') }

    get addMilestoneButton() { return $('[data-testid="case-milestones-add-milestone-button"]') }
    get milestoneNameInput() { return $('[data-testid="editable-label-name"]') }
    get addTaskButton() { return $('[data-testid="case-tasks-add-task-button"]') }
    get taskTitleInput() { return $('[data-testid="editable-label-title"]') }
    get taskDescriptionInput() { return $('[data-testid="task-dialog-textarea"]') }
    get taskSaveButton() { return $('[data-testid="task-dialog-save-button"]') }
    get addEventButton() { return $('[data-testid="case-events-page-add-event-btn"]') }
    get eventNameInput() { return $('[data-testid="editable-label-event"]') }
    get eventSaveButton() { return $('[data-testid="event-save-button"]') }
    get documentFileInput() { return $('[data-testid="documents-drop-zone"] input[type="file"]') }

    // Rows are matched by what only a data row has, so headers are left out
    get milestoneRows() { return $$('//*[@role="row"][.//button[@aria-label="Edit Milestone"]]') }
    get taskRows() { return $$('//*[@role="row"][.//button[@aria-label="Edit Task"]]') }
    get eventRows() { return $$('//*[@role="row"][.//button[@aria-label="Edit"]]') }
    get documentRows() { return $$('//*[@role="row"][.//input[@aria-label="Select case"]]') }

    // A saved note, as opposed to text still sitting in the input
    note(text) {
        return $(`//*[not(self::textarea)][normalize-space(text())="${text}"]`)
    }

    // Starts from the home page, which also reloads the app
    async reopenCase() {
        await browser.url('/')
        await this.casesNavButton.click()
        await $(`//*[@role="gridcell"]//button[normalize-space(.)="${this.caseName}"]`).click()
    }

    // tab is the data-testid suffix, e.g. caseNotes or milestones
    async openTab(tab) {
        await $(`[data-testid="view-edit-case-tab-${tab}"]`).click()
    }

    // Lists saved notes by source: Milestones, Tasks, Documents or Events
    async openNotesList(filter) {
        await this.openTab('caseNotes')
        await $(`//*[@role="tab" and not(@data-testid)][contains(.,"${filter}")]`).click()
    }

    async addNote(text) {
        await this.noteInput.setValue(text)
        await this.addNoteButton.click()
    }

    // Milestone, task and event notes are only kept once the panel is saved
    async savePanel(saveButton) {
        await saveButton.click()
        // Saving shows no known confirmation, so give the request time to finish
        await browser.pause(3000)
    }

    async search(text) {
        await this.searchInput.setValue(text)
    }

    async clearSearch() {
        await this.clearSearchButton.click()
    }

    // Gives the list time to load before deciding it is empty
    async hasRows(getRows) {
        return browser.waitUntil(async () => await getRows().length > 0, { timeout: 5000 })
            .catch(() => false)
    }

    async openMilestone(newName = 'Automation milestone') {
        await this.openTab('milestones')
        await this.addMilestoneButton.waitForDisplayed()
        if (!await this.hasRows(() => this.milestoneRows)) {
            await this.addMilestoneButton.click()
            await this.milestoneNameInput.setValue(newName)
            await this.taskSaveButton.click()
        }
        await browser.waitUntil(async () => await this.milestoneRows.length > 0)
        await (await this.milestoneRows)[0].$('(.//*[@role="gridcell"])[1]//button').click()
        await this.discussionTab.click()
    }

    async openTask(newTitle = 'Automation task') {
        await this.openTab('caseTasks')
        await this.addTaskButton.waitForDisplayed()
        if (!await this.hasRows(() => this.taskRows)) {
            await this.addTaskButton.click()
            await this.taskTitleInput.setValue(newTitle)
            await this.taskDescriptionInput.setValue(newTitle)
            await this.taskSaveButton.click()
        }
        await this.editFirstRow(() => this.taskRows, 'Edit Task')
    }

    async openEvent(newName = 'Automation event') {
        await this.openTab('caseEvents')
        await this.addEventButton.waitForDisplayed()
        if (!await this.hasRows(() => this.eventRows)) {
            await this.addEventButton.click()
            await this.eventNameInput.setValue(newName)
            await this.eventSaveButton.click()
        }
        await this.editFirstRow(() => this.eventRows, 'Edit')
    }

    // The row's buttons only appear on hover
    async editFirstRow(getRows, buttonLabel) {
        await browser.waitUntil(async () => await getRows().length > 0)
        const row = (await getRows())[0]
        await row.moveTo()
        await row.$(`button[aria-label="${buttonLabel}"]`).click()
        await this.discussionTab.click()
    }

    async openDocument(filePath = this.documentPath) {
        await this.openTab('caseDocuments')
        await this.documentFileInput.waitForExist()
        if (!await this.hasRows(() => this.documentRows)) {
            await this.documentFileInput.addValue(filePath)
        }
        await browser.waitUntil(async () => await this.documentRows.length > 0, { timeout: 30000 })
        await (await this.documentRows)[0].$('(.//*[@role="gridcell"])[3]').click()
        await this.documentNotesTab.click()
    }
}

export default new CaseNotes()
