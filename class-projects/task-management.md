### The project was completed in class 7 and this are addone that are required to be completed
Task Management App — Feature Enhancement Assignment
Continue working on the existing project. Do not rebuild the application from scratch.
***
Task 1: Project Name Validation

Implement proper validation while creating a project.

Reject empty project names and names containing only spaces.
Remove unnecessary spaces from the beginning and end of the project name.
Ensure the project name contains 3–30 characters.
Prevent duplicate project names, irrespective of uppercase or lowercase letters.
Display an appropriate error message when validation fails.
Clear the input field and error message after successful project creation.

Task 2: Ticket Form Validation

Add validation to the existing ticket creation modal.

Ensure the title contains 3–60 characters after trimming surrounding spaces.
Ensure the description contains 5–300 characters after trimming surrounding spaces.
Reject empty or whitespace-only titles and descriptions.
Ensure the priority is one of High, Medium or Low.
Allow ticket creation only when a project is selected.
Display relevant validation messages without closing the modal or clearing the entered information.
Create the ticket and close the modal only when all validations pass.

Task 3: Edit an Existing Ticket

Implement the functionality of the existing Edit button on each ticket card.

Open the existing ticket modal when the Edit button is clicked.
Populate the form with the selected ticket's title, description and priority.
Change the modal heading to Edit ticket and the submit button text to Save changes.
Apply the same validation rules used during ticket creation.
Update only the selected ticket without changing its ID or creating a duplicate ticket.
Update the ticket card and its priority colour after saving.
Discard unsaved changes if the modal is closed or Escape is pressed.
Reset the modal to create mode after editing or cancelling.

Task 4: Delete a Ticket

Implement the functionality of the existing Delete button on each ticket card.

Ask the user for confirmation before deleting a ticket.
Delete only the selected ticket from the active project.
Do not delete anything if the user cancels the confirmation.
Update the ticket list and ticket count immediately after deletion.
Display an appropriate empty-state message when the last ticket is deleted.
Ensure tickets belonging to other projects remain unaffected.

Task 5: Search Tickets

Add a search input above the ticket cards in the main workspace.

Search tickets using their title and description.
Display matching tickets as the user types.
Make the search case-insensitive and ignore surrounding spaces in the search query.
Search only within the currently selected project.
Display No matching tickets found when no tickets match the search.
Restore the ticket list when the search input is cleared, respecting any active priority filter.
Reset the search when switching projects and disable it when no project is selected.
Ensure searching does not modify or delete any stored tickets.

Example: Searching for login should display tickets such as Create Login Page and Fix Login Bug, as well as tickets containing the word in their description.

Task 6: Filter Tickets by Priority

Add a priority filter in the main workspace.

Provide four filter options: All, High, Medium and Low.
Display all tickets by default.
Display only matching tickets from the active project when a priority is selected.
Allow search and priority filtering to work together.
Update the ticket count to show the number of visible tickets out of the total, for example, Showing 2 of 5 tickets.
Display an appropriate message when no tickets match the selected filter.
Reset the filter to All when switching projects and disable it when no project is selected.
Ensure filtering does not modify the original ticket list.
Ensure creating, editing or deleting tickets respects the current search and filter.

Task 7: Mark Tickets as Completed or Pending

Introduce a completion status for each ticket.

Every newly created ticket should have a Pending status by default. Treat existing tickets without a status as pending.
Add a checkbox or button to mark a ticket as Completed.
Allow completed tickets to be marked as Pending again.
Visually distinguish completed tickets using a suitable style, such as a strikethrough on the title.
Display the current status on each ticket card while retaining its priority colour.
Display a completion summary for the active project, for example, 2 of 5 tickets completed.
Calculate the completion summary using all tickets in the project, even when a filter is active.
Ensure editing a ticket or switching projects does not reset its completion status.

Task 8: Rename an Existing Project

Add an option to rename the currently selected project.

Provide a Rename Project button in the main workspace.
Allow the user to enter a new project name.
Apply the project name validation rules from Task 1, excluding the project being renamed from the duplicate-name check.
Update the project name in both the sidebar and the main workspace heading.
Retain all existing tickets and the current project selection after renaming.
Do not make any changes if the user cancels the rename operation.
Hide or disable the rename option when no project is selected.

Task 9: Delete an Existing Project

Add an option to delete the currently selected project.

Provide a Delete Project button in the main workspace.
Ask for confirmation and inform the user that all tickets inside the project will also be deleted.
Remove the selected project and all its tickets only after confirmation.
Remove the deleted project from the sidebar.
Clear the ticket list, search, filter and completion summary, and reset the workspace to its initial state.
Disable ticket creation and other project-specific controls until another project is selected.
Ensure other projects and their tickets remain unchanged.
Allow users to create and select projects normally after deleting a project, including when all projects have been deleted.

Task 10: Persist Projects and Tickets Using Local Storage

Ensure that application data is retained when the browser is refreshed or reopened.

Store all projects and their respective tickets in Local Storage.
Restore previously saved projects and tickets when the application loads.
Save changes whenever a project is created, renamed or deleted.
Save changes whenever a ticket is created, edited, deleted or marked as completed/pending.
Retain ticket titles, descriptions, priorities, IDs and completion status after a refresh.
Ensure deleted projects and tickets do not reappear after a refresh.
Ensure newly created tickets receive unique IDs even after refreshing the application. Persist the next ticket ID so deleted IDs are not reused.
Handle the first visit gracefully when no data exists in Local Storage.
Ensure restored projects are displayed only once in the sidebar and can be selected normally.

***
General Instructions

Complete the tasks using the existing HTML, CSS and JavaScript files.
Ensure every functionality works independently for each project.
Update the underlying JavaScript data as well as the UI whenever a change is made.
Retain the existing project selection, modal behaviour and priority colours.
Test all functionalities together, including invalid inputs, empty projects, project switching and browser refreshes.
