const fromUnit = document.getElementById("fromUnit");
const degree = document.getElementById("degree");
const toUnit = document.getElementById("toUnit");
const button = document.getElementById("button");
const result = document.getElementById("result")


button.addEventListener("click" , function () {
   if(fromUnit.value === "C" && toUnit.value === "F") {
   const converted =  Number(degree.value) +32
   result.textContent = converted
   }
   function celsiusToFahrenheit(celsius) {
    return (celsius * 1.8) + 32;
}
console.log(celsiusToFahrenheit(25)); 
function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) / 1.8;


}



})
