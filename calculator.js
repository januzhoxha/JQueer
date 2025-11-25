$(document).ready(function () {
    let result = 0;
    let previous = 0;
    let operation = null;
    let current = '0';
    updateScreen(result);
    $('.button, .buttonBackspace, .buttonPlusMinus, .buttonDivision, .SQRT, .buttonMultiply, .buttonInverse, .buttonMinus, .PI, .buttonZero, .buttonDhjetor, .buttonAdd, .buttonEqual')
        .on('click', function () {

        let buttonPressed = $(this).html().trim();
        console.log(buttonPressed);
        if (buttonPressed === ',') buttonPressed = '.';

        if (buttonPressed === 'C') {
            result = 0;
            current = '0';
        } 
        else if (buttonPressed === 'CE') {
            current = '0';
        } 
        else if (buttonPressed === 'back') {
            current = current.slice(0, -1);
            if (current === '') current = '0';
        } 
        else if (buttonPressed === '+/-') {
            current = (parseFloat(current) * -1).toString();
        } 
        else if (buttonPressed === '.') {
            if (!current.includes('.')) current += '.';
        } 
        else if (isNumber(buttonPressed)) {
            if (current === '0') current = buttonPressed;
            else current = current + buttonPressed;
        } 
        else if (isOperator(buttonPressed)) {
            previous = parseFloat(current);
            operation = buttonPressed;
            current = '0';
        } 
        else if (buttonPressed === '%') {
            current = (parseFloat(current) / 100).toString();
        } 
        else if (buttonPressed === 'sqrt') {
            current = Math.sqrt(parseFloat(current)).toString();
        } 
        else if (buttonPressed === '1/x') {
            current = (1 / parseFloat(current)).toString();
        } 
        else if (buttonPressed.toLowerCase() === 'pi') {
            current = Math.PI.toString();
        } 
        else if (buttonPressed === '=') {
            current = operate(previous, current, operation).toString();
            operation = null;
        }

        updateScreen(current);
    });
});

updateScreen = function (displayVal) {
    displayVal = displayVal.toString();
    $('.display').html(displayVal.substring(0, 10));
};

isNumber = function (value) {
    return !isNaN(value);
};

isOperator = function (value) {
    return value === '/' || value === '*' || value === '+' || value === '-';
};

operate = function (a, b, operation) {
    a = parseFloat(a);
    b = parseFloat(b);

    if (operation === '+') return a + b;
    if (operation === '-') return a - b;
    if (operation === '/') return a / b;
    if (operation === '*') return a * b;
    return b;
};
