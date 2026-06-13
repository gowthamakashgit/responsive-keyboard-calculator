// Calculator Display
const display = document.getElementById("input");

// All Calculator Buttons
const buttons = document.querySelectorAll("button");

// Math Functions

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

    if (b === 0) {
        return "Cannot divide by zero";
    }

    return a / b;
}

function modulus(a, b) {

    if (b === 0) {
        return "Cannot divide by zero";
    }

    return a % b;
}

// Display Functions

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Expression Evaluation

function calculateExpression(expression) {

    const tokens =
        expression.match(/(\d+\.?\d*|[+\-*/%])/g);

    if (!tokens) {
        return "";
    }

    // First Pass (* / %)

    for (let i = 0; i < tokens.length; i++) {

        if (
            tokens[i] === "*" || tokens[i] === "/" || tokens[i] === "%") {

            const a = Number(tokens[i - 1]);
            const b = Number(tokens[i + 1]);

            let result;

            if (tokens[i] === "*") {
                result = multiply(a, b);
            }

            if (tokens[i] === "/") {

             result = divide(a, b);

             if (result === "Cannot divide by zero") {
                 return result;
                }
            }

            if (tokens[i] === "%") {

             result = modulus(a, b);

             if (result === "Cannot divide by zero") {
                  return result;
                }
            }

            tokens.splice(i - 1, 3, result);
            i--;
        }
    }

    // Second Pass (+ -)

    let result = Number(tokens[0]);

    for (let i = 1; i < tokens.length; i += 2) {

        const operator = tokens[i];
        const nextNumber = Number(tokens[i + 1]);

        if (operator === "+") {
            result = add(result, nextNumber);
        } 
        if (operator === "-") {
            result = subtract(result, nextNumber);
        }
    }

    return result;
}

// Calculate Result

function calculate() {

    const result = calculateExpression(display.value);

    if (result === "Cannot divide by zero") {
        alert(result);
        return;
    }

    display.value = result;
}


// Button Click Events

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        if (value === "AC") {
            clearDisplay();
        }

        else if (value === "DE") {
            deleteLast();
        }

        else if (value === "=") {
            calculate();
        }

        else {
            appendValue(value);
        }
    });
});


// Keyboard Events


document.addEventListener("keydown", (event) => {

    const allowedKeys = [
        "0","1","2","3","4",
        "5","6","7","8","9",
        "+","-","*","/","%",
        ".","Backspace","Enter",
        "Shift"
    ];

    if (!allowedKeys.includes(event.key)) {

        event.preventDefault();

        alert("Only numbers and operators (+ - * / %) are allowed.");

        return;
    }

    if (
        (event.key >= "0" && event.key <= "9") ||
        ["+","-","*","/","%", "."].includes(event.key)
    ) {
        appendValue(event.key);
    }

    if (event.key === "Backspace") {
        deleteLast();
    }

    if (event.key === "Enter") {
        calculate();
    }
});