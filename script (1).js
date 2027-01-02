// ===== 1. Constants =====
const CURRENCIES = ["INR", "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "SGD", "THB"];
const CATEGORIES = ["Sightseeing", "Food", "Shopping", "Adventure", "Transport", "Hotel", "Other"];

// Which budget group each activity category belongs to
const BUDGET_GROUP = {
  Sightseeing: "Activities", Adventure: "Activities", Food: "Food", Shopping: "Shopping",
  Transport: "Transportation", Hotel: "Accommodation", Other: "Other"
};

// Country code -> currency code
const COUNTRY_CURRENCY = {
  IN: "INR", US: "USD", GB: "GBP", JP: "JPY", AU: "AUD", CA: "CAD", CH: "CHF", CN: "CNY",
  SG: "SGD", TH: "THB", FR: "EUR", DE: "EUR", IT: "EUR", ES: "EUR", NL: "EUR", PT: "EUR",
  GR: "EUR", AT: "EUR", BE: "EUR", IE: "EUR"
};

// ===== 2. State: all the app's data in one object =====
const state = {
  view: "dashboard",
  destination: null,
  weather: null,
  searchResults: [],
  trips: load("trips", []),
  favourites: load("favourites", []),
  activeTripId: load("activeTripId", null),
  theme: load("theme", "light"),
  editingActivityId: null,
  editingTripId: null
};

// ===== 3. Small helper functions =====
function $(id) {
  return document.getElementById(id);
}

// Read from LocalStorage. If data is missing or broken, use the fallback.
function load(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    if (value === null) return fallback;
    if (Array.isArray(fallback) && !Array.isArray(value)) return fallback;
    return value;
  } catch (error) {
    return fallback;
  }
}

function save() {
  localStorage.setItem("trips", JSON.stringify(state.trips));
  localStorage.setItem("favourites", JSON.stringify(state.favourites));
  localStorage.setItem("activeTripId", JSON.stringify(state.activeTripId));
  localStorage.setItem("theme", JSON.stringify(state.theme));
}

// Stops typed text from being treated as HTML
function safe(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML.replaceAll('"', "&quot;");
}

// Create a div with a class and content, and add it to a parent
function addCard(parent, html, className = "card") {
  const div = document.createElement("div");
  div.className = className;
  div.innerHTML = html;
  parent.appendChild(div);
}

function showToast(message) {
  $("toast").textContent = message;
  $("toast").hidden = false;
  setTimeout(() => { $("toast").hidden = true; }, 2500);
}

function showLoading(element, message) {
  element.innerHTML = `<p class="loading">${message}</p>`;
}

// retry is the name of the action to run when the button is clicked
function showError(element, message, retry) {
  element.innerHTML = `<p class="error">${message}</p><button data-action="${retry}">Retry</button>`;
}

// One function for every API request
let pendingRequests = 0;

async function getJSON(url) {
  pendingRequests++;
  $("loader").hidden = false;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Request failed: " + response.status);
    return await response.json();
  } finally {
    pendingRequests--;
    $("loader").hidden = pendingRequests === 0;
  }
}

function getActiveTrip() {
  return state.trips.find(trip => trip.id === state.activeTripId);
}

function localTime(timezone) {
  return new Date().toLocaleString("en-IN", { timeZone: timezone, dateStyle: "medium", timeStyle: "short" });
}

// ===== 4. Switching views =====
function showView(name) {
  state.view = name;
  document.querySelectorAll(".view").forEach(section => {
    section.hidden = section.id !== name;
  });
  document.querySelectorAll("nav [data-view]").forEach(button => {
    button.classList.toggle("active", button.dataset.view === name);
  });
}

// ===== 5. Destination search (with debounce) =====
async function findCities(name, count) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=${count}`;
  const data = await getJSON(url);
  return data.results || [];
}

async function searchCity() {
  const query = $("searchInput").value.trim();
  const box = $("searchResults");
  showView("dashboard");

  if (query.length < 2) {
    box.innerHTML = `<p class="error">Type at least 2 characters.</p>`;
    return;
  }

  showLoading(box, "Searching destinations...");
  try {
    const results = await findCities(query, 5);
    // The user typed something new while we were waiting, so ignore this answer
    if (query !== $("searchInput").value.trim()) return;

    state.searchResults = results;
    if (results.length === 0) {
      box.innerHTML = "<p>No destinations found.</p>";
      return;
    }

    box.innerHTML = "";
    results.forEach((city, index) => {
      addCard(box, `
        <b>${safe(city.name)}</b>, ${safe(city.admin1 || "-")}, ${safe(city.country || "-")}
        <button data-action="select-city" data-index="${index}">Select</button>`);
    });
  } catch (error) {
    showError(box, "No response from the destination service.", "retry-search");
  }
}

let searchTimer;
function debouncedSearch() {
  clearTimeout(searchTimer);                 // cancel the previous timer
  searchTimer = setTimeout(searchCity, 500); // run 500ms after typing stops
}

// ===== 6. Destination and weather =====
function selectDestination(city) {
  clearTimeout(searchTimer);
  state.destination = city;
  $("searchResults").innerHTML = "";
  $("selectedName").textContent = `${city.name}, ${city.country}`;

  $("fromCurrency").value = "INR";
  $("toCurrency").value = COUNTRY_CURRENCY[city.country_code] || "USD";

  showView("dashboard");
  renderOverview();
  loadWeather();
  convertCurrency();
}

function renderOverview() {
  const city = state.destination;
  if (!city) {
    $("overview").innerHTML = "<p>Search for a city to start planning.</p>";
    return;
  }
  $("overview").innerHTML = `
    <h2>${safe(city.name)}, ${safe(city.country)}</h2>
    <p>Region: ${safe(city.admin1 || "-")}</p>
    <p>Latitude: ${city.latitude} | Longitude: ${city.longitude}</p>
    <p>Timezone: ${city.timezone} | Local time: ${localTime(city.timezone)}</p>
    <p>Population: ${city.population ? city.population.toLocaleString("en-IN") : "Not available"}</p>
    <button data-action="add-favourite">Add to favourites</button>
    <button data-action="new-trip">Plan a trip here</button>`;
}

// Turn Open-Meteo's weather code into words and a CSS class
function describeWeather(code) {
  if (code === 0) return { label: "Clear sky", type: "clear" };
  if (code <= 3) return { label: "Partly cloudy", type: "cloud" };
  if (code <= 48) return { label: "Fog", type: "cloud" };
  if (code <= 67) return { label: "Rain or drizzle", type: "rain" };
  if (code <= 77) return { label: "Snow", type: "cloud" };
  if (code <= 82) return { label: "Rain showers", type: "rain" };
  if (code <= 86) return { label: "Snow showers", type: "cloud" };
  return { label: "Thunderstorm", type: "rain" };
}

function fetchWeather(city) {
  return getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}` +
    "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset" +
    "&timezone=auto");
}

async function loadWeather() {
  const city = state.destination;
  if (!city) return;
  showLoading($("weather"), "Loading weather information...");
  $("forecast").innerHTML = "";

  try {
    const data = await fetchWeather(city);
    if (city !== state.destination) return; // another city was selected meanwhile
    state.weather = data;
    renderWeather();
  } catch (error) {
    showError($("weather"), "Weather information could not be loaded.", "retry-weather");
  }
}

function renderWeather() {
  const now = state.weather.current;
  const days = state.weather.daily;

  $("weather").innerHTML = `
    <h2>Current Weather</h2>
    <h3>${now.temperature_2m}°C - ${describeWeather(now.weather_code).label}</h3>
    <p>Humidity: ${now.relative_humidity_2m}% | Wind: ${now.wind_speed_10m} km/h |
       Rain chance today: ${days.precipitation_probability_max[0]}%</p>
    <p>Sunrise: ${days.sunrise[0].slice(11)} | Sunset: ${days.sunset[0].slice(11)}</p>`;

  $("forecast").innerHTML = "";
  days.time.forEach((date, i) => {
    const info = describeWeather(days.weather_code[i]);
    const dayName = new Date(date + "T00:00").toLocaleDateString("en-IN", { weekday: "long" });
    addCard($("forecast"), `
      <b>${dayName}</b>
      <p>${info.label}</p>
      <p>Max ${days.temperature_2m_max[i]}°C<br>Min ${days.temperature_2m_min[i]}°C</p>
      <p>Rain ${days.precipitation_probability_max[i]}%</p>`, "card " + info.type);
  });
}

// ===== 7. Currency converter =====
function fetchRate(from, to) {
  return getJSON(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`);
}

async function convertCurrency() {
  const amount = Number($("amount").value);
  const from = $("fromCurrency").value;
  const to = $("toCurrency").value;
  const box = $("currencyResult");

  if ($("amount").value === "" || !(amount > 0)) {
    box.innerHTML = `<p class="error">Enter an amount greater than 0.</p>`;
    return;
  }
  if (!from || !to || from === to) {
    box.innerHTML = `<p class="error">Choose two different currencies.</p>`;
    return;
  }

  $("convertBtn").disabled = true;
  showLoading(box, "Calculating exchange rate...");
  try {
    const data = await fetchRate(from, to);
    const rate = data.rates[to];
    box.innerHTML = `
      <h3>${amount} ${from} = ${(amount * rate).toFixed(2)} ${to}</h3>
      <p>Rate: 1 ${from} = ${rate} ${to} | Last updated: ${data.date}</p>`;
  } catch (error) {
    showError(box, "Currency conversion failed.", "retry-currency");
  } finally {
    $("convertBtn").disabled = false;
  }
}

// ===== 8. Trips =====
function openTripModal(id) {
  const form = $("tripForm");
  form.reset();
  $("tripError").textContent = "";
  state.editingTripId = id || null;

  const trip = state.trips.find(t => t.id === id);
  if (trip) {
    ["name", "start", "end", "budget", "notes"].forEach(field => {
      form.elements[field].value = trip[field];
    });
  } else if (state.destination) {
    form.elements.name.value = `Trip to ${state.destination.name}`;
  }
  $("tripModal").showModal();
}

function saveTrip(event) {
  event.preventDefault(); // stop the page from reloading
  const data = Object.fromEntries(new FormData($("tripForm")));
  data.name = data.name.trim();
  data.budget = Number(data.budget);
  const old = state.trips.find(t => t.id === state.editingTripId);

  let error = "";
  if (!data.name) error = "Trip name is required.";
  else if (!data.start || !data.end) error = "Start date and end date are required.";
  else if (data.end < data.start) error = "End date cannot be before start date.";
  else if (!(data.budget > 0)) error = "Budget must be greater than 0.";
  else if (old && old.activities.some(a => a.date < data.start || a.date > data.end))
    error = "Some activities are outside these dates.";

  if (error) {
    $("tripError").textContent = error;
    return;
  }

  if (old) {
    Object.assign(old, data); // copy the new values into the old trip
  } else {
    const trip = {
      ...data,
      id: Date.now(),
      destination: state.destination,
      activities: [],
      created: new Date().toLocaleDateString("en-IN")
    };
    state.trips.push(trip);
    state.activeTripId = trip.id;
  }

  save();
  $("tripModal").close();
  renderAll();
  showToast("Trip saved");
}

function openTrip(id) {
  state.activeTripId = id;
  save();
  $("filterDate").value = "";
  const trip = getActiveTrip();
  if (trip.destination) selectDestination(trip.destination);
  renderAll();
  showView("itinerary");
}

function deleteTrip(id) {
  if (!confirm("Delete this trip?")) return;
  state.trips = state.trips.filter(t => t.id !== id);
  if (state.activeTripId === id) state.activeTripId = null;
  save();
  renderAll();
}

function duplicateTrip(id) {
  const original = state.trips.find(t => t.id === id);
  const copy = JSON.parse(JSON.stringify(original)); // a completely separate copy
  copy.id = Date.now();
  copy.name = original.name + " (copy)";
  state.trips.push(copy);
  save();
  renderAll();
}

function renderTrips() {
  const list = $("tripList");
  list.innerHTML = state.trips.length ? "" : "<p>You have not created any trips yet.</p>";

  state.trips.forEach(trip => {
    const place = trip.destination ? `${trip.destination.name}, ${trip.destination.country}` : "No destination";
    addCard(list, `
      <h3>${safe(trip.name)}</h3>
      <p>${safe(place)} | ${trip.start} to ${trip.end} | Budget ₹${trip.budget}</p>
      <p>${safe(trip.notes)}</p>
      <p>${trip.activities.length} activities | Created ${trip.created}</p>
      <button data-action="open-trip" data-id="${trip.id}">Open</button>
      <button data-action="edit-trip" data-id="${trip.id}">Edit</button>
      <button data-action="duplicate-trip" data-id="${trip.id}">Duplicate</button>
      <button data-action="delete-trip" data-id="${trip.id}">Delete</button>`);
  });

  const favBox = $("favourites");
  favBox.innerHTML = state.favourites.length ? "" : "<p>No favourites yet.</p>";
  state.favourites.forEach((city, index) => {
    addCard(favBox, `
      ${safe(city.name)}, ${safe(city.country)}
      <button data-action="open-favourite" data-index="${index}">View</button>
      <button data-action="remove-favourite" data-index="${index}">Remove</button>`);
  });
}

// ===== 9. Activities =====
function openActivityModal(id) {
  const trip = getActiveTrip();
  if (!trip) {
    showToast("Create or open a trip first");
    openTripModal();
    return;
  }

  const form = $("activityForm");
  form.reset();
  $("activityError").textContent = "";
  state.editingActivityId = id || null;
  form.elements.date.value = trip.start;

  const activity = trip.activities.find(a => a.id === id);
  if (activity) {
    ["title", "date", "start", "end", "location", "category", "cost", "notes"].forEach(field => {
      form.elements[field].value = activity[field];
    });
  }
  $("activityModal").showModal();
}

function saveActivity(event) {
  event.preventDefault();
  const trip = getActiveTrip();
  const data = Object.fromEntries(new FormData($("activityForm")));
  data.title = data.title.trim();
  data.location = data.location.trim();
  data.cost = Number(data.cost);

  // Two activities overlap if each one starts before the other ends
  const clash = trip.activities.find(a =>
    a.id !== state.editingActivityId &&
    a.date === data.date &&
    data.start < a.end &&
    a.start < data.end
  );

  let error = "";
  if (!data.title) error = "Title is required.";
  else if (!data.date) error = "Date is required.";
  else if (data.date < trip.start || data.date > trip.end) error = "Date must be within the trip dates.";
  else if (!data.start || !data.end) error = "Start and end time are required.";
  else if (data.end <= data.start) error = "End time must be after start time.";
  else if (!data.location) error = "Location is required.";
  else if (data.cost < 0) error = "Cost cannot be negative.";
  else if (clash) error = `Overlaps with "${clash.title}" (${clash.start} to ${clash.end}).`;

  if (error) {
    $("activityError").textContent = error;
    return;
  }

  if (state.editingActivityId) {
    const old = trip.activities.find(a => a.id === state.editingActivityId);
    Object.assign(old, data);
  } else {
    trip.activities.push({ ...data, id: Date.now() });
  }

  save();
  $("activityModal").close();
  renderAll();
  showToast("Activity saved");
}

function deleteActivity(id) {
  if (!confirm("Delete this activity?")) return;
  const trip = getActiveTrip();
  trip.activities = trip.activities.filter(a => a.id !== id);
  save();
  renderAll();
}

function totalCost(activities) {
  return activities.reduce((sum, a) => sum + a.cost, 0);
}

function renderActivities() {
  const box = $("activities");
  const trip = getActiveTrip();
  if (!trip) {
    box.innerHTML = "<p>No trip is open. Create one in Saved Trips.</p>";
    return;
  }

  const date = $("filterDate").value;
  const category = $("filterCategory").value;

  const list = trip.activities
    .filter(a => !date || a.date === date)
    .filter(a => !category || a.category === category)
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));

  if (list.length === 0) {
    box.innerHTML = "<p>No activities to show.</p>";
    return;
  }

  box.innerHTML = `<p>${list.length} activities shown</p>`;
  let currentDate = "";

  list.forEach(a => {
    // Print a heading each time the date changes
    if (a.date !== currentDate) {
      currentDate = a.date;
      const dayTotal = totalCost(trip.activities.filter(x => x.date === a.date));
      addCard(box, `<h3>${a.date} - Day total: ₹${dayTotal}</h3>`, "");
    }
    addCard(box, `
      <b>${a.start} to ${a.end}: ${safe(a.title)}</b>
      <p>${safe(a.location)} | ${a.category} | ₹${a.cost}</p>
      <p>${safe(a.notes)}</p>
      <button data-action="edit-activity" data-id="${a.id}">Edit</button>
      <button data-action="delete-activity" data-id="${a.id}">Delete</button>`);
  });
}

// ===== 10. Budget =====
function renderBudget() {
  const trip = getActiveTrip();
  if (!trip) {
    $("budget").innerHTML = "<p>Open a trip to see its budget.</p>";
    $("summary").innerHTML = "<h2>Itinerary Summary</h2><p>No trip is open.</p>";
    return;
  }

  const spent = totalCost(trip.activities);
  const percent = Math.round((spent / trip.budget) * 100);
  const numberOfDays = (new Date(trip.end) - new Date(trip.start)) / 86400000 + 1;

  // Add up the cost for each budget group
  const groups = {};
  trip.activities.forEach(a => {
    const group = BUDGET_GROUP[a.category];
    groups[group] = (groups[group] || 0) + a.cost;
  });
  const groupText = Object.entries(groups).map(([name, cost]) => `${name}: ₹${cost}`).join(" | ");

  const html = `
    <h2>${safe(trip.name)}</h2>
    <p>Total: ₹${trip.budget} | Spent: ₹${spent} | Remaining: ₹${trip.budget - spent}</p>
    <p>Daily average: ₹${Math.round(spent / numberOfDays)} over ${numberOfDays} days</p>
    <progress value="${spent}" max="${trip.budget}"></progress>
    <p class="${percent > 100 ? "error" : ""}">${percent}% of budget used</p>
    <p>${groupText || "Nothing spent yet."}</p>`;

  $("budget").innerHTML = html;
  $("summary").innerHTML = html + `<button data-view="itinerary">Open itinerary</button>`;
}

// ===== 11. Compare two destinations =====
async function loadComparison(index) {
  const name = $("city" + (index + 1)).value.trim();
  const box = $("compare" + index);

  if (name.length < 2) {
    box.innerHTML = `<p class="error">Type at least 2 characters.</p>`;
    return;
  }

  showLoading(box, "Loading...");
  try {
    const cities = await findCities(name, 1);
    if (cities.length === 0) {
      box.innerHTML = "<p>No destination found.</p>";
      return;
    }
    const city = cities[0];
    const weather = await fetchWeather(city);
    const now = weather.current;
    const days = weather.daily;
    const average = list => (list.reduce((a, b) => a + b, 0) / list.length).toFixed(1);

    const currency = COUNTRY_CURRENCY[city.country_code] || "USD";
    let money = "₹1000 (same currency)";
    if (currency !== "INR") {
      try {
        const data = await fetchRate("INR", currency);
        money = `₹1000 = ${(1000 * data.rates[currency]).toFixed(2)} ${currency}`;
      } catch (error) {
        money = "Rate not available";
      }
    }

    box.innerHTML = `
      <h3>${safe(city.name)}, ${safe(city.country)}</h3>
      <p>Temperature: ${now.temperature_2m}°C</p>
      <p>Condition: ${describeWeather(now.weather_code).label}</p>
      <p>Rain chance: ${days.precipitation_probability_max[0]}%</p>
      <p>Timezone: ${city.timezone}</p>
      <p>Local time: ${localTime(city.timezone)}</p>
      <p>Latitude, Longitude: ${city.latitude}, ${city.longitude}</p>
      <p>Currency: ${money}</p>
      <p>7-day average: max ${average(days.temperature_2m_max)}°C, min ${average(days.temperature_2m_min)}°C</p>`;
  } catch (error) {
    showError(box, "Could not load this destination.", "retry-compare-" + index);
  }
}

// ===== 12. Events =====
function toggleTheme() {
  state.theme = state.theme === "light" ? "dark" : "light";
  document.body.classList.toggle("dark", state.theme === "dark");
  save();
}

// Event delegation: ONE click listener handles every button, including new ones
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.view) showView(button.dataset.view);

  const action = button.dataset.action;
  const id = Number(button.dataset.id);
  const index = Number(button.dataset.index);

  if (action === "select-city") selectDestination(state.searchResults[index]);
  if (action === "new-trip") openTripModal();
  if (action === "edit-trip") openTripModal(id);
  if (action === "open-trip") openTrip(id);
  if (action === "duplicate-trip") duplicateTrip(id);
  if (action === "delete-trip") deleteTrip(id);
  if (action === "add-activity") openActivityModal();
  if (action === "edit-activity") openActivityModal(id);
  if (action === "delete-activity") deleteActivity(id);
  if (action === "close-modal") button.closest("dialog").close();
  if (action === "retry-search") searchCity();
  if (action === "retry-weather") loadWeather();
  if (action === "retry-currency") convertCurrency();
  if (action === "retry-compare-0") loadComparison(0);
  if (action === "retry-compare-1") loadComparison(1);
  if (action === "toggle-theme") toggleTheme();

  if (action === "add-favourite") {
    const exists = state.favourites.some(c => c.id === state.destination.id);
    if (!exists) state.favourites.push(state.destination);
    save();
    renderTrips();
    showToast(exists ? "Already a favourite" : "Added to favourites");
  }
  if (action === "open-favourite") selectDestination(state.favourites[index]);
  if (action === "remove-favourite") {
    state.favourites.splice(index, 1);
    save();
    renderTrips();
  }
  if (action === "clear-filters") {
    $("filterDate").value = "";
    $("filterCategory").value = "";
    renderActivities();
  }
  if (action === "clear-data" && confirm("Delete all trips and favourites?")) {
    localStorage.clear();
    location.reload();
  }
});

$("searchInput").addEventListener("input", debouncedSearch);
$("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  clearTimeout(searchTimer);
  searchCity();
});
$("currencyForm").addEventListener("submit", event => {
  event.preventDefault();
  convertCurrency();
});
$("compareForm").addEventListener("submit", async event => {
  event.preventDefault();
  // Both requests run at the same time
  await Promise.all([loadComparison(0), loadComparison(1)]);
});
$("tripForm").addEventListener("submit", saveTrip);
$("activityForm").addEventListener("submit", saveActivity);
$("filterDate").addEventListener("change", renderActivities);
$("filterCategory").addEventListener("change", renderActivities);
$("themeBtn").addEventListener("click", toggleTheme);
$("navSearch").addEventListener("click", () => {
  showView("dashboard");
  $("searchInput").focus();
});
$("refreshBtn").addEventListener("click", () => {
  if (!state.destination) {
    showToast("Select a destination first");
    return;
  }
  renderOverview();
  loadWeather();
  convertCurrency();
});

// ===== 13. Start the app =====
function renderAll() {
  renderTrips();
  renderActivities();
  renderBudget();
}

function fillSelect(id, values) {
  values.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    $(id).appendChild(option);
  });
}

function start() {
  fillSelect("fromCurrency", CURRENCIES);
  fillSelect("toCurrency", CURRENCIES);
  $("toCurrency").value = "USD";
  $("filterCategory").innerHTML = `<option value="">All</option>`;
  fillSelect("filterCategory", CATEGORIES);
  fillSelect("activityCategory", CATEGORIES);

  // Ignore any saved trip that is damaged
  state.trips = state.trips.filter(trip => trip && Array.isArray(trip.activities));

  document.body.classList.toggle("dark", state.theme === "dark");
  renderOverview();
  renderAll();

  // Continue with the last opened trip
  const trip = getActiveTrip();
  if (trip && trip.destination) selectDestination(trip.destination);
}

start();
setInterval(renderOverview, 60000); // keep the local time up to date
