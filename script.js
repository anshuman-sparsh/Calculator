document.addEventListener('DOMContentLoaded', function () {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');

    let currentInput = '';
    let operator = '';
    let previousInput = '';

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.dataset.value;

            // Handle number and decimal input
            if (!isNaN(value) || value === '.') {
                if (currentInput.includes('.') && value === '.') return;
                currentInput += value;
                display.innerText = currentInput;
            }

            // Handle operator input
            else if (['+', '-', '*', '/'].includes(value)) {
                if (currentInput === '' && previousInput === '') return;
                if (previousInput !== '') {
                    calculate();
                }
                operator = value;
                previousInput = currentInput;
                currentInput = '';
            }

            // Handle equals button
            else if (value === '=') {
                if (previousInput === '' || currentInput === '') return;
                calculate();
                operator = ''; // Reset operator after calculation
            }

            // Handle clear button
            else if (value === 'C') {
                currentInput = '';
                previousInput = '';
                operator = '';
                display.innerText = '0';
            }
        });
    });

    function calculate() {
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);

        if (isNaN(prev) || isNaN(current)) return;

        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    display.innerText = 'Error';
                    currentInput = '';
                    previousInput = '';
                    operator = '';
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }

        currentInput = result.toString();
        previousInput = ''; // Clear previous input after calculation
        display.innerText = currentInput;
    }
});