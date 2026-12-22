Project Overview
- I'm working on an automated testing project for theCaseWork web application. I will be testing 4 components

Technology
- JavaScript (ES Modules)
- WebdriverIO
- Mocha

Each Component should have its own pageobject file and test file in the respective folder
Component 1 - Login page 
    - Positive test the login process
    - Negative test the login process
    - Click on ToS
    - Click on forgot password
Component 2 - Header action buttons
    - Click on the active account
    - Click on ToS, Privacy Policy, and Data Processing Agreement
    - Click on active account settings
    - Click on your non-active account
    - Repeat steps after switching accounts
    - Return to Scale account
    - Click on Notifications
        - Dismiss individual notifications
        - Dismiss all notifications
        - Change a case status and refresh the page to add a new notification to the notifications menu
    - Switch to Dark mode and back
    - Log out and back in
Component 3 - Notes tab
    - Add a new note
    - Go to an existing milestone, or add one if none exist. Add a note in the milestone
    - Repeat step 2 with a task, a document, and an event
    - Search for an existing note.
    - Confirm that the clear text button in the search bar clears the text
Component 4 - Create Client Button
    Do a positive test
        - Fill out every box with valid inputs
    Do a negative test
        - Try making a client without filling the required boxes
    Boundary test
        - Test minimum and maximum accepted input lengths.
        - Test special characters.
        - Test empty strings and whitespace.
        - Test invalid formats.
        - Test unexpected but potentially valid inputs.
        - Test the maximum number of phone numbers the application allows.
    Add as many phone numbers as it is possible


// Commands
- Run tests: `npm run wdio`


// Code Style
- Use camelCase when naming
- Page objects should generally contain:
    - Element selectors.
    - Reusable interaction methods.
    - Page-specific helper functions.
Test files should contain:
    - Test descriptions.
    - Test execution.
    - Assertions.
    - Test-specific setup and teardown.
- Prioritize reusable functions and maintainable code.
- Avoid unnecessary complexity.
- Don't rewrite entire files when smaller modifications will work.

Development Rules

- Inspect relevant existing code before making changes.
- Follow the existing coding conventions and naming patterns.
- Avoid introducing unnecessary dependencies.
- Don't modify unrelated files.
- Don't assume selectors are unique; verify them when possible.
- Prefer stable selectors such as data-testid attributes.
- When troubleshooting, explain the cause of the problem rather than just providing a fix.
- Ask before making substantial architectural changes.

// Testing Workflow

- Work on one component at a time.
- Do not start working on another component until the current component is complete.
- Before creating a test, inspect the existing application and relevant page objects.
- Verify selectors before using them whenever possible.
- Include appropriate assertions to verify that tests actually pass or fail as expected.
- Do not assume a successful click means the expected result occurred.
- Report any issues or unexpected behavior encountered during testing.
- Do not invent test results or claim a test passed without running it.

