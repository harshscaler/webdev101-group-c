# TripWise — Smart Travel Planner

## Project Overview

TripWise is a data-driven travel planning website. It allows users to search for destinations, view live weather information, convert currencies, compare destinations, create day-wise itineraries and save complete trips.

This project is intentionally more complex than a basic task management application. It combines local user-created data with information received from multiple APIs. Students will need to coordinate asynchronous requests, update different parts of the page dynamically and maintain application state while the user moves between different sections.

The project should be built as a single-page application using HTML, CSS and vanilla JavaScript. Normal interactions should not require a full-page refresh.

---

## Project Objective

The objective is to build a complete travel planning application where a user can:

- Search for a city or destination.
- Select a destination from search results.
- View current weather and a multi-day forecast.
- View the destination timezone and local time.
- Convert a travel budget into another currency.
- Create and manage a day-wise travel itinerary.
- Add multiple activities to a trip.
- Compare two destinations.
- Save multiple trips.
- Edit and delete saved trip information.
- Refresh remote data when required.
- Continue using saved trips after refreshing the browser.

---

## Example User Scenario

The user wants to plan a trip to Paris.

1. The user searches for `Paris`.
2. The application displays matching locations.
3. The user selects Paris, France.
4. The application obtains the coordinates of Paris.
5. The application fetches current weather and the seven-day forecast.
6. The application displays the local timezone and time.
7. The user enters a budget in Indian Rupees.
8. The application converts the budget into Euros.
9. The user creates a five-day itinerary.
10. The user adds sightseeing, food and transport activities.
11. The user compares Paris with London.
12. The user saves the trip.
13. The user refreshes the browser and continues from the saved trip.

---

## APIs Used

### Open-Meteo Geocoding API

The geocoding API is used to search for cities and locations.

It can provide:

- City name
- Country name
- Region
- Latitude
- Longitude
- Timezone
- Population

Documentation: [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

### Open-Meteo Weather API

The weather API is used to load:

- Current temperature
- Weather condition
- Wind speed
- Humidity
- Rain probability
- Sunrise and sunset
- Multi-day forecast

Documentation: [Open-Meteo Weather API](https://open-meteo.com/en/docs)

Open-Meteo provides free non-commercial access and does not require an API key for the basic use cases required in this project. Students should still follow the provider's usage and attribution guidelines.

### Frankfurter Currency API

The Frankfurter API is used to fetch exchange rates and convert the user's budget into another currency.

It can be used for:

- INR to EUR conversion
- USD to INR conversion
- EUR to GBP conversion
- Other supported currency pairs

Documentation: [Frankfurter API](https://www.frankfurter.dev/)

Frankfurter provides free exchange-rate data without requiring an API key.

---

## Important Data Limitation

The weather and currency APIs provide data to the application, but they do not permanently store the user's itinerary.

Therefore, the project should separate remote data from user-created data.

| Data | Source | Editable by User | Storage |
|---|---|---:|---|
| City information | Open-Meteo | No | Application state |
| Weather information | Open-Meteo | No | Application state |
| Exchange rate | Frankfurter | No | Application state |
| Saved trips | TripWise | Yes | LocalStorage |
| Itinerary activities | TripWise | Yes | LocalStorage |
| Budget information | TripWise | Yes | LocalStorage |
| Favourite destinations | TripWise | Yes | LocalStorage |

Users update remote information by making a fresh API request. They update their own trip information through the application, which is stored in LocalStorage.

---

## Website Wireframe

### Overall Application Layout

```mermaid
flowchart TB
    Header["Header: Logo, Destination Search, Saved Trips, Compare, Theme"]

    subgraph Application["Application Body"]
        direction LR
        Sidebar["Sidebar: Dashboard, Saved Trips, Compare, Settings"]
        Main["Main Workspace: Destination Data, Weather, Budget, Itinerary"]
    end

    Header --> Application
```

### Dashboard Layout

```mermaid
flowchart TB
    Title["TripWise Dashboard"]
    Search["Destination Search"]
    Results["Search Results"]
    Overview["Destination Overview: Weather, Local Time, Budget"]
    Forecast["Seven-Day Weather Forecast"]
    Itinerary["Upcoming Itinerary and Budget Summary"]

    Title --> Search
    Search --> Results
    Results --> Overview
    Overview --> Forecast
    Forecast --> Itinerary
```

### Desktop Layout

| Area | Contents |
|---|---|
| Header | Logo, global search, saved trips, comparison button, theme toggle |
| Left sidebar | Dashboard, saved trips, comparison, settings |
| Main heading | Selected destination, country and local time |
| Weather section | Current weather and weather summary |
| Destination section | Coordinates, timezone, country and population |
| Forecast section | Multi-day weather cards |
| Budget section | Currency converter and budget summary |
| Itinerary section | Activities grouped by date |
| Notification area | Loading messages, success messages and errors |

### Mobile Layout

On smaller screens:

- The sidebar should become a menu or bottom navigation.
- Weather and budget cards should stack vertically.
- Forecast cards should become horizontally scrollable.
- Itinerary cards should use the full available width.
- Modals should fit within the mobile viewport.
- Buttons should remain easy to tap.
- Long destination names should wrap correctly.

---

## Main Website Sections

### 1. Header

The header should contain:

- TripWise logo
- Destination search
- Saved Trips button
- Compare Destinations button
- Theme toggle
- Selected destination indicator
- Refresh button
- Loading indicator when remote data is being fetched

The header should remain visible while the user navigates through the application.

### 2. Sidebar

The sidebar should contain:

- Dashboard
- Search Destinations
- Saved Trips
- Compare Destinations
- Itinerary
- Settings

When a navigation item is selected:

- The active navigation item should be highlighted.
- The main content should change.
- The selected view should be rendered.
- Previously selected data should remain available.

### 3. Main Workspace

The main workspace should change according to the selected section.

Possible views:

- Dashboard view
- Destination details view
- Saved trips view
- Destination comparison view
- Itinerary view
- Settings view

---

## Feature 1: Destination Search

The user should be able to search for a city or destination.

### Required Behaviour

- Accept a city name from the user.
- Display a loading state while searching.
- Fetch matching cities from the geocoding API.
- Display multiple matching locations.
- Show the city, country and region for each result.
- Allow the user to select one result.
- Display an empty state when no result is found.
- Display a useful error state if the request fails.

### Required DOM Work

Students should dynamically:

- Read the search input.
- Create result cards.
- Add city and country information.
- Add selection controls.
- Store city details using data attributes.
- Remove old results before rendering new results.
- Show and hide loading indicators.
- Replace the empty state when results are available.

### Required Concepts

- Input events
- Fetch requests
- Asynchronous functions
- Dynamic element creation
- Event delegation
- Data attributes
- Empty states
- Error states

---

## Feature 2: Debounced Search

The application should not make an API request for every character entered by the user.

The search should wait for a short period after the user stops typing before making the request.

This will help students understand:

- Timers
- Delayed function execution
- Search optimisation
- Asynchronous user interactions

Advanced students can use request cancellation so that an older search response does not overwrite a newer search response.

---

## Feature 3: Destination Selection

When the user selects a city:

1. Store the destination details.
2. Hide the search results.
3. Show a destination loading state.
4. Request the weather information.
5. Request the currency information.
6. Display the destination dashboard.

The selected destination should include:

- City name
- Country
- Region
- Latitude
- Longitude
- Timezone
- Population, when available
- Local time

---

## Feature 4: Weather Dashboard

The weather section should display:

- Current temperature
- Weather condition
- Wind speed
- Humidity
- Rain probability
- Sunrise
- Sunset
- Seven-day forecast

Each day in the forecast should be displayed as a separate card.

Example information for a forecast card:

| Field | Example |
|---|---|
| Day | Monday |
| Maximum temperature | 20°C |
| Minimum temperature | 14°C |
| Weather condition | Partly cloudy |
| Rain probability | 20% |

### Required DOM Work

Students should dynamically:

- Create the main weather card.
- Create forecast cards using the API response.
- Convert weather codes into readable labels.
- Add visual classes based on the condition.
- Show skeleton or loading content before the response arrives.
- Replace loading content after a successful response.
- Display an error message when the weather request fails.

---

## Feature 5: Currency Converter

The currency section should contain:

- Amount input
- Source currency dropdown
- Destination currency dropdown
- Convert button
- Converted amount
- Exchange rate
- Last updated information

### Required Validation

- Amount cannot be empty.
- Amount must be numeric.
- Amount must be greater than zero.
- Source currency must be selected.
- Destination currency must be selected.
- Source and destination currencies should not be identical.

### Required DOM Work

Students should dynamically:

- Show the conversion loading state.
- Disable the button during the request.
- Display the converted value.
- Display validation messages.
- Display API errors.
- Re-enable the button after the operation finishes.

---

## Feature 6: Itinerary Builder

The itinerary builder is the primary user-created part of the project.

Users should be able to create a day-wise itinerary for a trip.

Each activity should contain:

- Date
- Start time
- End time
- Activity title
- Location
- Category
- Estimated cost
- Notes

### Activity Categories

- Sightseeing
- Food
- Shopping
- Adventure
- Transport
- Hotel
- Other

### Required Operations

- Add an activity.
- Edit an activity.
- Delete an activity.
- View activity details.
- Filter activities by date.
- Filter activities by category.
- Sort activities by time.
- Calculate the total cost for a day.
- Display an empty state when no activities are available.

### Required DOM Work

Students should dynamically:

- Open an activity modal.
- Populate the modal form while editing.
- Display validation errors.
- Create activity cards.
- Group cards by date.
- Sort cards by start time.
- Update the activity count.
- Update the total cost.
- Remove deleted activities from the page.

---

## Feature 7: Overlapping Activity Detection

The application should identify overlapping activities on the same date.

Example:

- 10:00 AM to 12:00 PM — Eiffel Tower
- 11:00 AM to 1:00 PM — Louvre Museum

The application should display a message explaining that the two activities overlap.

Students will need to:

- Compare activities on the same date.
- Compare start and end times.
- Detect conflicts.
- Display a validation message.
- Prevent or warn about conflicting activities.

---

## Feature 8: Budget Management

Users should be able to define and track their trip budget.

Budget categories can include:

- Transportation
- Accommodation
- Food
- Activities
- Shopping
- Other

The dashboard should display:

- Total budget
- Amount spent
- Remaining amount
- Daily average
- Amount spent by category
- Percentage of budget used

The budget progress indicator should update automatically whenever an activity is added, edited or deleted.

---

## Feature 9: Destination Comparison

The user should be able to compare two destinations.

The comparison should include:

- Current temperature
- Weather condition
- Rain probability
- Timezone
- Local time
- Latitude and longitude
- Currency conversion
- Seven-day temperature summary

Both destination requests should be made together where possible. The application should show separate loading and error states for the two destinations.

Example comparison fields:

| Feature | Paris | London |
|---|---:|---:|
| Current temperature | 18°C | 15°C |
| Rain probability | 20% | 45% |
| Timezone | Europe/Paris | Europe/London |
| Currency | EUR | GBP |

---

## Feature 10: Saved Trips

Users should be able to save and manage complete trips.

Each trip should contain:

- Trip name
- One or more destinations
- Start date
- End date
- Budget
- Itinerary activities
- Notes
- Created date

Users should be able to:

- Save a trip.
- Open a saved trip.
- Rename a trip.
- Edit trip dates.
- Delete a trip.
- Duplicate a trip.
- Continue editing a trip after reopening it.

---

## Feature 11: LocalStorage

The following data should remain available after refreshing the browser:

- Saved trips
- Destination details saved inside a trip
- Itinerary activities
- Budget information
- Favourite destinations
- Selected theme
- Last selected trip

The application should also handle invalid or corrupted LocalStorage data gracefully.

---

## Feature 12: Loading, Error and Empty States

Every dynamic section should support three states.

### Loading State

Examples:

- Searching destinations...
- Loading weather information...
- Calculating exchange rate...
- Loading saved trips...

### Error State

Examples:

- Weather information could not be loaded.
- Currency conversion failed.
- No response received from the destination service.

Each important error should provide a retry action where possible.

### Empty State

Examples:

- No destinations found.
- You have not created any trips yet.
- No activities have been added for this date.

The application should never leave a blank section without explaining its current state.

---

## Required DOM Manipulation

The following elements must be created or updated dynamically using JavaScript:

- Search result cards
- Destination overview
- Weather card
- Forecast cards
- Currency result
- Saved trip cards
- Itinerary activity cards
- Budget statistics
- Comparison cards
- Loading indicators
- Skeleton states
- Error messages
- Empty states
- Toast notifications
- Modal content
- Active navigation state

Students should practise:

- Selecting elements.
- Creating elements.
- Appending elements.
- Removing elements.
- Updating text.
- Updating classes.
- Updating attributes.
- Using data attributes.
- Rendering lists.
- Re-rendering after state changes.
- Using event delegation for dynamic elements.

---

## Event Handling Requirements

Students should use event listeners instead of inline event handlers.

Required event types may include:

- Click events
- Submit events
- Input events
- Change events
- Keyboard events
- Drag events, if drag-and-drop is implemented

Event delegation should be used for dynamically generated elements such as:

- Search result cards
- Saved trip cards
- Activity cards
- Delete buttons
- Edit buttons
- Comparison controls

---

## State Management Requirements

The application should maintain a central state rather than placing unrelated data in many global variables.

The state should track:

- Current view
- Selected destination
- Weather data
- Currency data
- Saved trips
- Active trip
- Active itinerary date
- Selected filters
- Modal visibility
- Loading status
- Error status
- Theme preference

Whenever the state changes, the relevant part of the interface should also be updated.

---

## Validation Requirements

### Destination Search

- Search cannot be empty.
- Search should contain at least two characters.
- A useful message should be displayed when no destination is found.

### Budget Form

- Amount is required.
- Amount must be numeric.
- Amount must be greater than zero.
- Currency must be selected.

### Activity Form

- Activity title is required.
- Date is required.
- Start time is required.
- End time is required.
- End time must be after start time.
- Estimated cost cannot be negative.
- Location cannot be empty.

### Trip Form

- Trip name is required.
- Start date is required.
- End date is required.
- End date cannot be before the start date.

---

## Suggested Project Organisation

Students may organise the project using separate JavaScript files or ES modules.

Suggested responsibilities:

| Module | Responsibility |
|---|---|
| Application entry | Start the application and load initial data |
| State management | Store and update application state |
| API layer | Communicate with external APIs |
| DOM rendering | Render pages, cards, modals and states |
| Event handling | Handle clicks, forms, inputs and delegation |
| Storage | Read and write LocalStorage data |
| Search | Search, debounce and result selection |
| Weather | Load and display weather information |
| Currency | Convert budgets and display rates |
| Itinerary | Add, edit, delete and filter activities |
| Trips | Save, open, duplicate and delete trips |
| Validation | Validate all forms and business rules |
| Utilities | Dates, times, formatting and reusable helpers |

---

## Project Scope

### Mandatory Features

- Destination search.
- Geocoding API integration.
- Weather API integration.
- Current weather display.
- Multi-day forecast display.
- Currency converter.
- Create itinerary activity.
- Edit itinerary activity.
- Delete itinerary activity.
- Itinerary filtering.
- Budget calculation.
- LocalStorage persistence.
- Form validation.
- Loading states.
- Error states.
- Empty states.
- Retry functionality.
- Responsive layout.
- Dynamic DOM rendering.
- Event delegation.
- Asynchronous API requests.
- `async/await` usage.
- Proper error handling.

### Advanced Features

Students can select any three or more advanced features:

- Destination comparison.
- Debounced search.
- Request cancellation.
- Overlapping activity detection.
- Multiple destinations in one trip.
- Export trip data.
- Print itinerary.
- Dark mode.
- Budget analytics.
- Weather-based suggestions.
- Drag-and-drop itinerary ordering.
- Map integration.
- Favourite destinations.
- Duplicate trip functionality.

### Out of Scope

The following features are not required:

- User authentication.
- Backend database.
- Hotel booking.
- Flight booking.
- Payment processing.
- Real-time collaboration.
- Actual reservation systems.
- Server-side API key management.
- Admin dashboard.

---

## Development Milestones

### Milestone 1: Static Layout

Build the basic interface:

- Header
- Sidebar
- Dashboard
- Search form
- Weather section
- Budget section
- Itinerary section
- Modal structure

### Milestone 2: Destination Search

Implement:

- Search input
- Geocoding API request
- Loading state
- Result rendering
- Empty result state
- Destination selection

### Milestone 3: Weather Integration

Implement:

- Current weather request
- Current weather card
- Multi-day forecast
- Weather labels
- Loading state
- Error handling

### Milestone 4: Currency Integration

Implement:

- Currency form
- Exchange-rate request
- Conversion display
- Input validation
- Loading and error states

### Milestone 5: Itinerary Management

Implement:

- Add activity
- Edit activity
- Delete activity
- Date filtering
- Category filtering
- Time sorting
- Daily cost calculation

### Milestone 6: LocalStorage

Implement:

- Save trips
- Restore trips
- Update trips
- Delete trips
- Handle invalid stored data

### Milestone 7: Advanced Features

Students should select and implement their chosen advanced features.

### Milestone 8: Testing and Polish

Students should:

- Test all forms.
- Test API failures.
- Test empty states.
- Test the application on mobile.
- Remove console errors.
- Improve accessibility.
- Add a README.
- Deploy the application.

---

## Final Acceptance Criteria

The project will be considered complete when:

- A user can search for a destination.
- Search results are rendered dynamically.
- The user can select a destination.
- Weather data loads asynchronously.
- The application displays a multi-day forecast.
- Currency conversion works correctly.
- The user can create an itinerary activity.
- The user can edit an activity.
- The user can delete an activity.
- The application calculates the budget automatically.
- Data remains available after refreshing the browser.
- Loading states are visible.
- API errors are handled.
- Empty states are displayed.
- Retry functionality is available for failed requests.
- No full-page refresh is needed for normal interactions.
- Event delegation is used for dynamic content.
- The layout works on desktop and mobile.
- The browser console contains no uncaught errors.

---

## Student Deliverables

Each student should submit:

1. GitHub repository link.
2. Deployed website link.
3. README file.
4. List of APIs used.
5. Screenshots of the application.
6. List of completed features.
7. List of advanced features.
8. Known limitations.
9. Explanation of the DOM manipulation used.
10. Explanation of the asynchronous JavaScript used.
11. Explanation of LocalStorage usage.
12. Explanation of validation and error handling.

The README should contain:

- Project name
- Project description
- Problem statement
- Features
- APIs used
- How to run the project
- Screenshots
- Responsive behaviour
- Future improvements
- Known limitations

---

## Learning Outcomes

After completing this project, students should be able to:

- Build a multi-section single-page application.
- Manipulate the DOM based on changing application state.
- Render API data dynamically.
- Work with nested objects and arrays.
- Use `map`, `filter`, `find`, `sort` and `reduce` in a real application.
- Handle forms and validations.
- Work with LocalStorage.
- Use `fetch` and asynchronous functions.
- Handle loading, error and empty states.
- Coordinate multiple API requests.
- Use event delegation.
- Build reusable rendering logic.
- Design a responsive user interface.
- Connect user actions with data updates.
- Debug asynchronous behaviour.

TripWise should demonstrate that students can build a complete, interactive web application rather than only individual JavaScript exercises.
