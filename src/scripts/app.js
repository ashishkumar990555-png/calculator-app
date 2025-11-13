// This file contains the JavaScript code for the calculator functionality. 
// It includes functions to handle button clicks, perform calculations, and update the display.

const display = document.getElementById('display');
let currentInput = '';

function appendToDisplay(value) {
    currentInput += value;
    display.value = currentInput;
}

function clearDisplay() {
    currentInput = '';
    display.value = '';
}

function calculateResult() {
    try {
        // Evaluate the expression safely
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
    } catch {
        display.value = 'Error';
        currentInput = '';
    }
}

// Event listeners for buttons
document.querySelectorAll('.number').forEach(button => {
    button.addEventListener('click', () => appendToDisplay(button.innerText));
});

document.querySelectorAll('.operator').forEach(button => {
    button.addEventListener('click', () => appendToDisplay(button.innerText));
});

document.getElementById('equals').addEventListener('click', calculateResult);
document.getElementById('clear').addEventListener('click', clearDisplay);