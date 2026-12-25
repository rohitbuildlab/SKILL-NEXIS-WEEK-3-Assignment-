// Select the button and color label using getElementById()
const colorButton = document.getElementById("colorButton");
const colorInfo = document.getElementById("colorInfo");

// List of accessible colors with good contrast against white text
const colors = [
    "#16a34a", // Green
    "#dc2626", // Red
    "#9333ea", // Purple
    "#ea580c", // Orange
    "#0d9488", // Teal
    "#db2777", // Pink
    "#2563eb"  // Blue (default)
];

// Keep track of which color in the array should be applied next
let currentColorIndex = 0;

/**
 * Changes the button's background color each time it is clicked.
 */
function changeButtonColor() {
    // Pick the next color from the array
    const nextColor = colors[currentColorIndex];

    // Modify the CSS background-color property using JavaScript
    colorButton.style.backgroundColor = nextColor;
    colorInfo.textContent = "Current color: " + nextColor;

    // Move to the next index and loop back to 0 at the end of the array
    currentColorIndex = (currentColorIndex + 1) % colors.length;
}

// Attach a click event listener to the button
colorButton.addEventListener("click", changeButtonColor);
