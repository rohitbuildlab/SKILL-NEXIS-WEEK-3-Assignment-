// Select DOM elements needed for input, button click, and output
const numberInput = document.getElementById("numberInput");
const checkBtn = document.getElementById("checkBtn");
const resultDisplay = document.getElementById("result");

/**
 * Checks whether the entered number is even or odd
 * and updates the result area dynamically.
 */
function checkEvenOdd() {
    // Read the raw text value from the input field
    const rawValue = numberInput.value.trim();

    // Reset previous status styles before showing a new message
    resultDisplay.className = "result-box";

    // Handle invalid non-numeric input in browsers where badInput is set
    if (numberInput.validity && numberInput.validity.badInput) {
        resultDisplay.textContent = "Please enter a valid number.";
        resultDisplay.classList.add("error");
        return;
    }

    // Handle empty input field
    if (rawValue === "") {
        resultDisplay.textContent = "Please enter a number.";
        resultDisplay.classList.add("error");
        return;
    }

    // Convert the string input into a JavaScript Number
    const number = Number(rawValue);

    // Check if the converted value is not a valid finite number
    if (isNaN(number) || !isFinite(number)) {
        resultDisplay.textContent = "Please enter a valid number.";
        resultDisplay.classList.add("error");
        return;
    }

    // Even and odd only apply to whole numbers (integers)
    if (!Number.isInteger(number)) {
        resultDisplay.textContent = "Please enter a valid whole number.";
        resultDisplay.classList.add("error");
        return;
    }

    // Use the modulus (%) operator to find the remainder when divided by 2
    if (number % 2 === 0) {
        resultDisplay.textContent = "The number is Even.";
        resultDisplay.classList.add("even");
    } else {
        resultDisplay.textContent = "The number is Odd.";
        resultDisplay.classList.add("odd");
    }
}

// Run checkEvenOdd when the user clicks the button
checkBtn.addEventListener("click", checkEvenOdd);

// Also allow pressing the Enter key inside the input box
numberInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkEvenOdd();
    }
});
