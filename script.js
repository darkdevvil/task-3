function convertTemp() {
  let temp = document.getElementById("temp").value;
  let unit = document.getElementById("unit").value;
  let result = "";

  if (temp === "") {
    document.getElementById("result").innerText = "Please enter a value";
    return;
  }

  temp = parseFloat(temp);

  if (unit === "C") {
    result =
      `${(temp * 9/5 + 32).toFixed(2)} °F | ${(temp + 273.15).toFixed(2)} K`;
  }
  else if (unit === "F") {
    result =
      `${((temp - 32) * 5/9).toFixed(2)} °C | ${((temp - 32) * 5/9 + 273.15).toFixed(2)} K`;
  }
  else {
    result =
      `${(temp - 273.15).toFixed(2)} °C | ${((temp - 273.15) * 9/5 + 32).toFixed(2)} °F`;
  }

  document.getElementById("result").innerText = result;
}
