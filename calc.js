document.addEventListener('DOMContentLoaded', () => {
    const binaryInput = document.getElementById('binary');
    const octalInput = document.getElementById('octal');
    const decimalInput = document.getElementById('decimal');
    const hexadecimalInput = document.getElementById('hexadecimal');
    const convertButton = document.getElementById('convert');
    const clearButton = document.getElementById('clear');
    const lightModeButton = document.getElementById('light-mode');
    const darkModeButton = document.getElementById('dark-mode');
    const body = document.body;

    const convertValues = () => {
        let inputValue = '';
        let base = 10;
        let decimal = NaN;

        if (binaryInput.value.trim() !== '') {
            inputValue = binaryInput.value.trim();
            decimal = parseInt(inputValue, 2);
        } else if (octalInput.value.trim() !== '') {
            inputValue = octalInput.value.trim();
            decimal = parseInt(inputValue, 8);
        } else if (decimalInput.value.trim() !== '') {
            inputValue = decimalInput.value.trim();
            decimal = parseInt(inputValue, 10);
        } else if (hexadecimalInput.value.trim() !== '') {
            inputValue = hexadecimalInput.value.trim();
            decimal = parseInt(inputValue, 16);
        }

        if (!isNaN(decimal) && decimal >= 0) {
            binaryInput.value = decimal.toString(2);
            octalInput.value = decimal.toString(8);
            decimalInput.value = decimal;
            hexadecimalInput.value = decimal.toString(16).toUpperCase();
        } else {
            alert('Please enter valid number/ Veuillez entrer une valeur correspondante !');
            clearValues();
        }
    };

    const clearValues = () => {
        binaryInput.value = '';
        octalInput.value = '';
        decimalInput.value = '';
        hexadecimalInput.value = '';
    };

    const switchToLightMode = () => {
        body.classList.remove('dark-mode');
    };

    const switchToDarkMode = () => {
        body.classList.add('dark-mode');
    };

    convertButton.addEventListener('click', convertValues);
    clearButton.addEventListener('click', clearValues);
    lightModeButton.addEventListener('click', switchToLightMode);
    darkModeButton.addEventListener('click', switchToDarkMode);
});