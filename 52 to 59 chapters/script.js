function fillCity() {
  var cityName;
  var zipEntered = document.getElementById("zip").value;

  switch (zipEntered) {
    case "60608":
      cityName = "Chicago";
      break;
    case "68114":
      cityName = "Omaha";
      break;
    case "53212":
      cityName = "Milwaukee";
      break;
    default:
      cityName = ""; // agar zip match na ho
  }

  document.getElementById("city").value = cityName;
}