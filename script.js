// Select DOM elements for inputs, operator buttons, and result display
const firstNumberInput = document.getElementById("firstNumber");
const secondNumberInput = document.getElementById("secondNumber");
const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");
const multiplyBtn = document.getElementById("multiplyBtn");
const divideBtn = document.getElementById("divideBtn");
const resultBox = document.getElementById("resultBox");

// Separate functions for each basic arithmetic operation
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

/**
 * Displays a message in the result area with either success or error styling.
 */
function showResult(message, isError) {
    resultBox.textContent = message;
    resultBox.className = "result-box";

    if (isError) {
        resultBox.classList.add("error");
    } else {
        resultBox.classList.add("success");
    }
}

/**
 * Reads and validates both inputs, performs the chosen operation,
 * and updates the result area dynamically.
 */
function calculate(operator) {
    const firstRaw = firstNumberInput.value.trim();
    const secondRaw = secondNumberInput.value.trim();

    // Check for invalid non-numeric input
    if (
        (firstNumberInput.validity && firstNumberInput.validity.badInput) ||
        (secondNumberInput.validity && secondNumberInput.validity.badInput)
    ) {
        showResult("Please enter valid numbers in both fields.", true);
        return;
    }

    // Check for empty input fields
    if (firstRaw === "" || secondRaw === "") {
        showResult("Please enter both numbers.", true);
        return;
    }

    // Convert input strings to numeric values
    const num1 = Number(firstRaw);
    const num2 = Number(secondRaw);

    if (isNaN(num1) || isNaN(num2) || !isFinite(num1) || !isFinite(num2)) {
        showResult("Please enter valid numbers in both fields.", true);
        return;
    }

    let answer;

    // Perform the selected arithmetic operation
    if (operator === "+") {
        answer = add(num1, num2);
    } else if (operator === "-") {
        answer = subtract(num1, num2);
    } else if (operator === "*") {
        answer = multiply(num1, num2);
    } else if (operator === "/") {
        // Prevent division by zero
        if (num2 === 0) {
            showResult("Error: Cannot divide by zero.", true);
            return;
        }
        answer = divide(num1, num2);
    }

    // Round floating-point inaccuracies cleanly (e.g. 0.1 + 0.2)
    const formattedAnswer = Number(answer.toFixed(6));
    showResult("Result: " + formattedAnswer, false);
}

// Attach click event listeners to each operator button
addBtn.addEventListener("click", function () {
    calculate("+");
});

subtractBtn.addEventListener("click", function () {
    calculate("-");
});

multiplyBtn.addEventListener("click", function () {
    calculate("*");
});

divideBtn.addEventListener("click", function () {
    calculate("/");
});
