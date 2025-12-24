const WeatherApp = {

  apiKey: 'c66f1e6b2dc27c485de02a8c9aa37ef4',
  elements: {
    weatherIconEl: document.getElementById('weather-icon'),
    temperatureEl: document.querySelector('.temperature'),
    cityEl: document.querySelector('.city'),
    conditionEl: document.querySelector('.condition'),
    searchInput: document.getElementById('type'),
    searchButton: document.getElementById('button'),
  },
  init() {
    this.setupEventListeners();
    this.fetchWeatherByCity('Delhi');
  },
  setupEventListeners() {
    this.elements.searchButton.addEventListener('click', () => this.handleSearch());
    this.elements.searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.handleSearch();
      }
    });
  },
  handleSearch() {
    const city = this.elements.searchInput.value.trim();
    if (city) {
      this.fetchWeatherByCity(city);
    }
  },
  async fetchWeatherByCity(city) {
    try {
      const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${this.apiKey}`;
      const geoResponse = await fetch(geoUrl);
      const geoData = await geoResponse.json();

      if (!geoResponse.ok || geoData.length === 0) {
        throw new Error('City not found.');
      }

      const { lat, lon } = geoData[0];
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`;
      const weatherResponse = await fetch(weatherUrl);
      const weatherData = await weatherResponse.json();

      if (!weatherResponse.ok) {
        throw new Error('Weather data not available.');
      }

      this.displayWeatherData(weatherData);

    } catch (error) {
      console.error('Error fetching weather data:', error);
      this.displayError(error.message);
    }
  },
  displayWeatherData(data) {
    const { name, main, weather } = data;
    const weatherDescription = weather[0].description;
    const weatherIconCode = weather[0].icon;

    this.elements.cityEl.textContent = name;
    this.elements.temperatureEl.textContent = `${Math.round(main.temp)}°C`;
    this.elements.conditionEl.textContent = weatherDescription.charAt(0).toUpperCase() + weatherDescription.slice(1);
    this.elements.weatherIconEl.src = `https://openweathermap.org/img/wn/${weatherIconCode}@4x.png`;
  },
  displayError(message) {
    this.elements.cityEl.textContent = "Error: " + message;
    this.elements.temperatureEl.textContent = '--°C';
    this.elements.conditionEl.textContent = '---';
    this.elements.weatherIconEl.src = '';
  }
};
document.addEventListener('DOMContentLoaded', () => WeatherApp.init());