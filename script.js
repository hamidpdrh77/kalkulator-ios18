let currentInput = '0';
let expressionText = '';
let justCalculated = false;

const displayEl = document.getElementById('display');
const expressionEl = document.getElementById('expression');

function updateDisplay() {
    displayEl.textContent = currentInput;
    expressionEl.textContent = expressionText;
}

function appendNumber(num) {
    if (currentInput === '0' || justCalculated) {
        currentInput = (num === '.') ? '0.' : num;
        if (justCalculated) expressionText = '';
        justCalculated = false;
    } else {
        if (num === '.' && currentInput.includes('.')) return;
        currentInput += num;
    }
    updateDisplay();
}

function appendOperator(op) {
    currentInput += op;
    justCalculated = false;
    updateDisplay();
}

function backspace() {
    if (justCalculated) {
        clearDisplay();
        return;
    }
    currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    expressionText = '';
    justCalculated = false;
    updateDisplay();
}

function toggleSign() {
    if (currentInput !== '0') {
        currentInput = currentInput.startsWith('-') ? currentInput.slice(1) : '-' + currentInput;
        updateDisplay();
    }
}

function percent() {
    const num = parseFloat(currentInput);
    if (!isNaN(num)) {
        currentInput = String(num / 100);
        updateDisplay();
    }
}

function calculate() {
    try {
        expressionText = currentInput;
        const sanitized = currentInput
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/−/g, '-');
        let result = eval(sanitized);
        currentInput = String(Number(result.toFixed(8)));
        justCalculated = true;
        updateDisplay();
    } catch {
        currentInput = 'Error';
        justCalculated = true;
        updateDisplay();
    }
}
