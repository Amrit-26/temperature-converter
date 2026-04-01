function toCelsius(value, unit) {
    if (unit === "C") return value;
    if (unit === "F") return (value - 32) * 5/9;
    if (unit === "K") return value - 273.15;
    if (unit === "R") return (value - 491.67) * 5/9;
    if (unit === "Re") return value * 5/4;
}

function convert() {
    let value = parseFloat(document.getElementById("tempValue").value);
    let unit = document.getElementById("unit").value;

    if (isNaN(value)) {
        alert("Enter a valid number");
        return;
    }

    let c = toCelsius(value, unit);

    let results = {
        "Celsius (°C)": c,
        "Fahrenheit (°F)": (c * 9/5) + 32,
        "Kelvin (K)": c + 273.15,
        "Rankine (°R)": (c + 273.15) * 9/5,
        "Reaumur (°Ré)": c * 4/5
    };

    let output = document.getElementById("output");
    output.innerHTML = "";

    for (let key in results) {
        output.innerHTML += `<li class="list-group-item">${key}: ${results[key].toFixed(2)}</li>`;
    }
}
