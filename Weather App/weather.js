const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const errorMessage = document.getElementById("errorMessage");

const conditions = [
  { name: "Sunny", icon: "☀️", bg: "linear-gradient(135deg, #f7971e, #ffd200)" },
  { name: "Cloudy", icon: "☁️", bg: "linear-gradient(135deg, #757f9a, #d7dde8)" },
  { name: "Rainy", icon: "🌧", bg: "linear-gradient(135deg, #314755, #26a0da)" },
  { name: "Stormy", icon: "⛈", bg: "linear-gradient(135deg, #232526, #414345)" },
  { name: "Snowy", icon: "❄️", bg: "linear-gradient(135deg, #83a4d4, #b6fbff)" }
];

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) {
    showError("Please enter a city name.");
    return;
  }
  generateFakeWeather(city);
});

function generateFakeWeather(city) {

  errorMessage.textContent = "";

  const randomCondition =
    conditions[Math.floor(Math.random() * conditions.length)];

  const temp = Math.floor(Math.random() * 35) + 5;
  const humidity = Math.floor(Math.random() * 60) + 30;
  const wind = (Math.random() * 15).toFixed(1);

  document.getElementById("cityName").textContent = city;
  document.getElementById("temp").textContent = `${temp}°C`;
  document.getElementById("condition").textContent = randomCondition.name;
  document.getElementById("humidity").textContent = `${humidity}%`;
  document.getElementById("wind").textContent = `${wind} km/h`;
  document.getElementById("icon").textContent = randomCondition.icon;

  document.getElementById("date").textContent =
    new Date().toDateString();

  document.body.style.background = randomCondition.bg;

  weatherInfo.style.display = "block";
}

function showError(message) {
  errorMessage.textContent = message;
}