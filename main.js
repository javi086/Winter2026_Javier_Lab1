
let fahrenheit=0;

while (fahrenheit != 999) {
    fahrenheit = prompt("Enter Fahrenheit temperature or 999 to exit:");

    if (fahrenheit == 999) {
        alert("Exiting...");
        break;
    }
    if (fahrenheit < -100 || fahrenheit < 212) {
         let celsius = (fahrenheit - 32) * 5 / 9;
        alert("Celsius: " + celsius);
    } else {
        alert("Temperature out of range for conversion.");
    }
}

