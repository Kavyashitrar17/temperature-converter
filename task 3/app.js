function convertTemperature() {
    let degrees = parseFloat(document.getElementById("degrees").value);
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let resultDisplay = document.getElementById("result");

    if (isNaN(degrees)) {
        resultDisplay.textContent = "Please enter a valid number!";
        return;
    }
    if (from === to) {
        resultDisplay.textContent = `${degrees} °${to[0]}`;
        return;
    }

    let celsiusValue;

    // Convert input to Celsius
    if (from === "Celsius") {
        celsiusValue = degrees;
    } else if (from === "Fahrenheit") {
        celsiusValue = (degrees - 32) * 5/9;
    } else if (from === "Kelvin") {
        celsiusValue = degrees - 273.15;
    }

    // Convert from Celsius to target unit
    let finalValue;
    if (to === "Celsius") {
        finalValue = celsiusValue;
    } else if (to === "Fahrenheit") {
        finalValue = (celsiusValue * 9/5) + 32;
    } else if (to === "Kelvin") {
        finalValue = celsiusValue + 273.15;
    }

    resultDisplay.textContent = `${finalValue.toFixed(4)} °${to[0]}`;
}

