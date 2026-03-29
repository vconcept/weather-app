const apiKey = "4fffc77e52fb43a303a65939edfc4186";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    weatherResult.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  try {
    // STEP 1: Get coordinates using Geocoding API
    const geoResponse = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`
    );

    const geoData = await geoResponse.json();

    if (geoData.length === 0) {
      weatherResult.innerHTML = "<p>City not found.</p>";
      return;
    }

    const { lat, lon, name, country } = geoData[0];

    // STEP 2: Fetch weather using coordinates
    const weatherResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    const weatherData = await weatherResponse.json();

    displayWeather(weatherData, name, country);

  } catch (error) {
    weatherResult.innerHTML =
      "<p>Error fetching weather data. Try again later.</p>";
    console.error(error);
  }
}

function displayWeather(data, cityName, country) {
  const temperature = data.main.temp;
  const description = data.weather[0].description;
  const humidity = data.main.humidity;
  const windSpeed = data.wind.speed;

  weatherResult.innerHTML = `
    <h2>${cityName}, ${country}</h2>
    <h3>${temperature}°C</h3>
    <p>${description}</p>
    <p>💧 Humidity: ${humidity}%</p>
    <p>🌬 Wind: ${windSpeed} m/s</p>
  `;
}