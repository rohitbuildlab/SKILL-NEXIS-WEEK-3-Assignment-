// Select DOM elements used by the Weather App
const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusMessage = document.getElementById("statusMessage");
const weatherCard = document.getElementById("weatherCard");

const locationName = document.getElementById("locationName");
const weatherCondition = document.getElementById("weatherCondition");
const weatherIcon = document.getElementById("weatherIcon");
const temperatureValue = document.getElementById("temperatureValue");
const conditionMain = document.getElementById("conditionMain");
const humidityValue = document.getElementById("humidityValue");

// Base URLs for OpenWeatherMap Geocoding and Current Weather APIs
const GEOCODING_API_URL = "https://api.openweathermap.org/geo/1.0/direct";
const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather";

/**
 * Displays a status message (loading or error) to the user.
 */
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = "status-message " + type;
}

/**
 * Hides the loading/error status message area.
 */
function hideStatus() {
    statusMessage.textContent = "";
    statusMessage.className = "status-message hidden";
}

/**
 * Hides the weather card so stale weather data is never shown after an error.
 */
function hideWeatherCard() {
    weatherCard.classList.add("hidden");
}

/**
 * Checks whether a valid OpenWeatherMap API key is configured in config.js.
 */
function hasConfiguredApiKey() {
    return (
        typeof API_KEY !== "undefined" &&
        typeof API_KEY === "string" &&
        API_KEY.trim() !== "" &&
        API_KEY !== "YOUR_OPENWEATHERMAP_API_KEY"
    );
}

/**
 * Step 1: Convert a city name into latitude and longitude using Geocoding API.
 */
async function getCityCoordinates(cityName) {
    const geocodeUrl =
        GEOCODING_API_URL +
        "?q=" +
        encodeURIComponent(cityName) +
        "&limit=1&appid=" +
        encodeURIComponent(API_KEY.trim());

    const response = await fetch(geocodeUrl);

    if (!response.ok) {
        if (response.status === 401) {
            throw new Error("Invalid API key. Please check your OpenWeatherMap API key in config.js.");
        }
        throw new Error("API request failed while looking up the city (HTTP " + response.status + ").");
    }

    const locations = await response.json();

    if (!Array.isArray(locations) || locations.length === 0) {
        throw new Error("City not found. Please enter a valid city name.");
    }

    return {
        lat: locations[0].lat,
        lon: locations[0].lon,
        fallbackName: locations[0].name
    };
}

/**
 * Step 2: Fetch current weather data using the coordinates from Geocoding API.
 */
async function getWeatherByCoordinates(lat, lon) {
    const weatherUrl =
        WEATHER_API_URL +
        "?lat=" +
        encodeURIComponent(lat) +
        "&lon=" +
        encodeURIComponent(lon) +
        "&units=metric&appid=" +
        encodeURIComponent(API_KEY.trim());

    const response = await fetch(weatherUrl);

    if (!response.ok) {
        if (response.status === 401) {
            throw new Error("Invalid API key. Please check your OpenWeatherMap API key in config.js.");
        }
        throw new Error("API request failed while fetching weather data (HTTP " + response.status + ").");
    }

    return await response.json();
}

/**
 * Step 3: Render the parsed JSON weather data inside the weather card.
 */
function displayWeather(weatherData, fallbackCityName) {
    const city = weatherData.name || fallbackCityName;
    const country = weatherData.sys && weatherData.sys.country ? weatherData.sys.country : "";
    const temperature = Math.round(weatherData.main.temp);
    const humidity = weatherData.main.humidity;

    // Extract condition details safely from the weather array
    const weatherInfo =
        Array.isArray(weatherData.weather) && weatherData.weather.length > 0
            ? weatherData.weather[0]
            : null;

    const category = weatherInfo && weatherInfo.main ? weatherInfo.main : "N/A";
    const description = weatherInfo && weatherInfo.description ? weatherInfo.description : category;
    const iconCode = weatherInfo && weatherInfo.icon ? weatherInfo.icon : "";

    // Update text content in the DOM
    locationName.textContent = country ? city + ", " + country : city;
    weatherCondition.textContent = description;
    temperatureValue.textContent = temperature + "°C";
    conditionMain.textContent = category;
    humidityValue.textContent = humidity + "%";

    // Display official OpenWeatherMap icon when available
    if (iconCode !== "") {
        weatherIcon.src = "https://openweathermap.org/img/wn/" + iconCode + "@2x.png";
        weatherIcon.alt = description + " weather icon";
        weatherIcon.classList.remove("hidden");
    } else {
        weatherIcon.src = "";
        weatherIcon.alt = "";
        weatherIcon.classList.add("hidden");
    }

    // Show the populated weather card
    weatherCard.classList.remove("hidden");
}

/**
 * Coordinates input validation, API calls, loading indicator, and error handling.
 */
async function handleWeatherSearch(event) {
    // Prevent form submission from refreshing the page
    event.preventDefault();

    const cityName = cityInput.value.trim();

    // Hide any previous weather card before starting a new lookup
    hideWeatherCard();

    // Validate empty city input
    if (cityName === "") {
        showStatus("Please enter a city name.", "error");
        return;
    }

    // Ensure the user has configured their OpenWeatherMap API key
    if (!hasConfiguredApiKey()) {
        showStatus(
            "API key not configured. Please add your OpenWeatherMap API key in weather-app/config.js.",
            "error"
        );
        return;
    }

    // Show loading feedback and disable the search button during the request
    showStatus("Loading weather data...", "loading");
    searchBtn.disabled = true;

    try {
        const coordinates = await getCityCoordinates(cityName);
        const weatherData = await getWeatherByCoordinates(coordinates.lat, coordinates.lon);

        hideStatus();
        displayWeather(weatherData, coordinates.fallbackName);
    } catch (error) {
        hideWeatherCard();

        // Fetch throws a TypeError when the browser cannot reach the network
        if (error instanceof TypeError) {
            showStatus("Unable to connect. Please check your internet connection.", "error");
        } else {
            showStatus(error.message, "error");
        }
    } finally {
        // Always re-enable the search button so the app never gets stuck
        searchBtn.disabled = false;
    }
}

// Listen for form submission (works for both clicking Search and pressing Enter)
weatherForm.addEventListener("submit", handleWeatherSearch);
