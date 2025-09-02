//forward coding positionstack with location
const getGeolocation = () => {
  let output = document.getElementById("output");
  output.textContent = "Finding location...";
  const api_key = "dc97668e14ed3d20ae4a31c7abff4dc6";

  const api_url = `http://api.positionstack.com/v1/forward?access_key=${api_key}&query=1600%20Pennsylvania%20Ave%20NW,%20Washington%20DC&limit=10&output=json`;

  fetch(api_url)
    .then((response) => response.json())
    .then((data) => {
      console.log("positionstack data", data);
    });
};

const getLocationById = () => {
  document
    .getElementById("find-location")
    .addEventListener("click", getGeolocation);
};

getLocationById();

//using reverse geocoding on positionStack
const getLocationByLongAndLat = () => {
  const api_key = "dc97668e14ed3d20ae4a31c7abff4dc6";
  const longitude = document.getElementById("longitude").value;
  const latitude = document.getElementById("latitude").value;
  const api_url = `http://api.positionstack.com/v1/reverse?access_key=${api_key}&query=${latitude},${longitude}`;

  fetch(api_url)
    .then((response) => response.json())
    .then((data) => {
      console.log("Reverse Geocoding data", data);
      let reverseOutput = document.createElement("div");
      reverseOutput.innerHTML = `
           <h2>Location: ${data.data[0].label}</h2>
      `;
      document.getElementById("reverse-output").appendChild(reverseOutput);
    });
};

const reverseOutputBtn = document.getElementById("find-reverse-location");
reverseOutputBtn.addEventListener("click", getLocationByLongAndLat);

const getLocationByLongitudeAndLatitude = () => {
  const api_key = "3d73a33dbcda5ec50bff4716c591c483";
  const longitude = document.getElementById("longitude").value;
  const latitude = document.getElementById("latitude").value;

  const api_url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${api_key}`;

  fetch(api_url)
    .then((response) => response.json())
    .then((data) => {
      console.log("Weather Api data", data);
      let weatherOutput = document.createElement("div");
      weatherOutput.innerHTML = `
        <h2>Weather Information</h2>
        <p>Location: ${data.name}</p>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Weather: ${data.weather[0].description}</p>
      `;
      document.getElementById("weather-output").appendChild(weatherOutput);
    });
};

const weatherInfoButton = document.getElementById("weather-info");
weatherInfoButton.addEventListener("click", getLocationByLongitudeAndLatitude);
