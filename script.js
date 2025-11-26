function calculate(operation) {
    const num1 = parseFloat(document.getElementById('number1').value);
    const num2 = parseFloat(document.getElementById('number2').value);
    const resultElement = document.getElementById('result');

    if (isNaN(num1) || isNaN(num2)) {
        resultElement.textContent = 'Введите оба числа!';
        resultElement.parentElement.classList.add('error');
        setTimeout(() => {
            resultElement.parentElement.classList.remove('error');
        }, 500);
        return;
    }

    let result;

    switch (operation) {
        case 'add':
            result = num1 + num2;
            break;
        case 'subtract':
            result = num1 - num2;
            break;
        case 'multiply':
            result = num1 * num2;
            break;
        case 'divide':
            if (num2 === 0) {
                resultElement.textContent = 'Деление на ноль!';
                resultElement.parentElement.classList.add('error');
                setTimeout(() => {
                    resultElement.parentElement.classList.remove('error');
                }, 500);
                return;
            }
            result = num1 / num2;
            break;
        default:
            result = 0;
    }

    result = Math.round(result * 100000000) / 100000000;

    resultElement.textContent = result;
    animateResult();
}

function clearCalculator() {
    document.getElementById('number1').value = '';
    document.getElementById('number2').value = '';
    document.getElementById('result').textContent = '0';
}

function animateResult() {
    const resultElement = document.getElementById('result');
    resultElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
        resultElement.style.transform = 'scale(1)';
    }, 200);
}

document.getElementById('number1').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        document.getElementById('number2').focus();
    }
});

document.getElementById('number2').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calculate('add');
    }
});

resultElement = document.getElementById('result');
resultElement.style.transition = 'transform 0.2s';
