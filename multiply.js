function multiply(a, b) {
    if (a === '' || b === '' || Number.isNaN(Number(a)) || Number.isNaN(Number(b))) {
        throw new Error('Please enter valid numbers.');
    }
    return Number(a) * Number(b);
}

const num1Input = prompt('Enter first number');
const num2Input = prompt('Enter second number');

try {
    const result = multiply(num1Input, num2Input);
    alert('Product: ' + result);
    console.log('Product:', result);
} catch (error) {
    alert(error.message);
    console.log(error.message);
}
