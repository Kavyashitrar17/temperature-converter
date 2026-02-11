const degreesInput = document.getElementById("degrees");
const fromUnit = document.getElementById("from");
const toUnit = document.getElementById("to");
const resultDisplay = document.getElementById("result");
const errorMsg = document.getElementById("error");
const swapBtn = document.getElementById("swap");
const copyBtn = document.getElementById("copyBtn");
const historyList = document.getElementById("historyList");

let history = [];



function convertTemperature() {

    let value = degreesInput.value.trim();

    if (value === "") {
        resultDisplay.textContent = "—";
        errorMsg.textContent = "";
        return;
    }

    if (isNaN(value)) {
        errorMsg.textContent = "Please enter a valid number";
        resultDisplay.textContent = "—";
        return;
    }

    errorMsg.textContent = "";
    let degrees = parseFloat(value);

    let from = fromUnit.value;
    let to = toUnit.value;

    if (from === to) {
        displayResult(degrees, to);
        return;
    }

    let celsius;

    switch(from){
        case "Celsius":
            celsius = degrees;
            break;
        case "Fahrenheit":
            celsius = (degrees - 32) * 5/9;
            break;
        case "Kelvin":
            celsius = degrees - 273.15;
            break;
    }

    
    let finalValue;

    switch(to){
        case "Celsius":
            finalValue = celsius;
            break;
        case "Fahrenheit":
            finalValue = (celsius * 9/5) + 32;
            break;
        case "Kelvin":
            finalValue = celsius + 273.15;
            break;
    }

    displayResult(finalValue, to);
}



function displayResult(value, unit){
    const rounded = value.toFixed(2);
    const symbol = unit === "Celsius" ? "°C" :
                   unit === "Fahrenheit" ? "°F" : "K";

    resultDisplay.textContent = `${rounded} ${symbol}`;

    addToHistory(rounded, symbol);
}



degreesInput.addEventListener("input", convertTemperature);
fromUnit.addEventListener("change", convertTemperature);
toUnit.addEventListener("change", convertTemperature);



swapBtn.addEventListener("click", () => {
    let temp = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = temp;
    convertTemperature();
});



copyBtn.addEventListener("click", () => {
    const text = resultDisplay.textContent;

    if(text !== "—"){
        navigator.clipboard.writeText(text);
        copyBtn.textContent = "Copied!";
        setTimeout(()=> copyBtn.innerHTML='<i class="fa-regular fa-copy"></i> Copy',1500);
    }
});



function addToHistory(value, symbol){
    const from = fromUnit.value;
    const to = toUnit.value;
    const original = degreesInput.value;

    const record = `${original} ${from} → ${value} ${symbol}`;

    history.unshift(record);
    if(history.length > 5) history.pop();

    renderHistory();
}

function renderHistory(){
    historyList.innerHTML = "";
    history.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        historyList.appendChild(li);
    });
}

