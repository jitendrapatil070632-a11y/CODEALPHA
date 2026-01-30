let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function percentage() {
    if (display.value !== "") {
        display.value = display.value / 100;
    }
}

function square() {
    if (display.value !== "") {
        display.value = Math.pow(display.value, 2);
    }
}

function squareRoot() {
    if (display.value !== "") {
        display.value = Math.sqrt(display.value);
    }
}

function plusMinus() {
    if (display.value !== "") {
        display.value = display.value * -1;
    }
}

/* Light/Dark Toggle */
function toggleTheme() {
    document.body.classList.toggle("light-theme");
}

/* Keyboard Support */
document.addEventListener("keydown", function (e) {
    if ("0123456789+-*/.".includes(e.key)) {
        appendValue(e.key);
    }
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") backspace();
    if (e.key === "Escape") clearDisplay();
});
