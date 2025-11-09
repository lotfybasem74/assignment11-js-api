async function search(cityName) {
  const response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=7d77b96c972b4d119a3151101212704&q=${cityName}&days=3`
  );

  if (response.ok && response.status !== 400) {
    const data = await response.json();
    displayCurrent(data.location, data.current);
    displayAnother(data.forecast.forecastday);
  }
}

const searchInput = document.getElementById("search");
searchInput.addEventListener("keyup", (event) => {
  search(event.target.value);
});

const weekDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function displayCurrent(location, currentWeather) {
  if (currentWeather != null) {
    const dateObj = new Date(currentWeather.last_updated.replace(" ", "T"));

    const html = `
      <div class="today forecast">
        <div class="forecast-header" id="today">
          <div class="day">${weekDays[dateObj.getDay()]}</div>
          <div class="date">${dateObj.getDate()} ${
      months[dateObj.getMonth()]
    }</div>
        </div>
        <div class="forecast-content" id="current">
          <div class="location">${location.name}</div>
          <div class="degree">
            <div class="num">${currentWeather.temp_c}<sup>o</sup>C</div>
            <div class="forecast-icon">
              <img src="https:${
                currentWeather.condition.icon
              }" alt="" width="90">
            </div>
          </div>
          <div class="custom">${currentWeather.condition.text}</div>
          <span><img src="images/icon-umberella.png" alt="">20%</span>
          <span><img src="images/icon-wind.png" alt="">18km/h</span>
          <span><img src="images/icon-compass.png" alt="">East</span>
        </div>
      </div>
    `;

    document.getElementById("forecast").innerHTML = html;
  }
}

function displayAnother(forecastDays) {
  let forecastHTML = "";

  for (let i = 1; i < forecastDays.length; i++) {
    const dayData = forecastDays[i];
    const dayName = weekDays[new Date(dayData.date.replace(" ", "T")).getDay()];

    forecastHTML += `
      <div class="forecast">
        <div class="forecast-header">
          <div class="day">${dayName}</div>
        </div>
        <div class="forecast-content">
          <div class="forecast-icon">
            <img src="https:${dayData.day.condition.icon}" alt="" width="48">
          </div>
          <div class="degree">${dayData.day.maxtemp_c}<sup>o</sup>C</div>
          <small>${dayData.day.mintemp_c}<sup>o</sup></small>
          <div class="custom">${dayData.day.condition.text}</div>
        </div>
      </div>
    `;
  }

  document.getElementById("forecast").innerHTML += forecastHTML;
}

search("cairo");
