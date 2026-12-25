/**
 * Formats and displays today's date inside the webpage.
 */
function displayTodaysDate() {
    // Select the target paragraph element from the DOM
    const dateDisplay = document.getElementById("dateDisplay");

    // Create a new Date object representing the current date and time
    const today = new Date();

    // Formatting options to show weekday, day, month name, and year
    const options = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    // Format the date into a readable string (e.g., "Sunday, 13 December 2026")
    const formattedDate = today.toLocaleDateString("en-GB", options);

    // Update the webpage with the dynamically generated date
    dateDisplay.textContent = formattedDate;
}

// Run displayTodaysDate automatically when the webpage finishes loading
window.addEventListener("DOMContentLoaded", displayTodaysDate);
