import React, { useEffect, useState } from "react";
import axios from "axios";
import Forecast from "./Forecast";

function WeatherApp() {
  const [city, setCity] = useState("Lagos");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    searchCity(city);
  }, []);

  function formatDate(timestamp) {
    const date = new Date(timestamp * 1000);
    const day = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][date.getDay()];
    const hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${day} ${hours}:${minutes}`;
  }

  function searchCity(city) {
    const apiKey = "b855321796285d566b1c9d1c9797b41d"; // Your OpenWeatherMap API key
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    axios.get(apiUrl).then((response) => {
      setWeather({
        city: response.data.name,
        description: response.data.weather[0].description,
        humidity: response.data.main.humidity,
        wind: response.data.wind.speed,
        temperature: Math.round(response.data.main.temp),
        iconUrl: `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`,
        time: response.data.dt,
      });
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    searchCity(city);
  }

  return (
    <>
      <header>
        <form className="search-form" onSubmit={handleSubmit}>
          <input
            type="search"
            placeholder="Enter a city.."
            required
            className="search-form-input"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <input type="submit" value="Search" className="search-form-button" />
        </form>
      </header>

      <main>
        <div className="weather-app">
          {weather && (
            <>
              <div className="weather-app-data">
                <div>
                  <h1 className="weather-app-city">{weather.city}</h1>
                  <p className="weather-app-details">
                    <span>{formatDate(weather.time)}</span>,{" "}
                    <span>{weather.description}</span>
                    <br />
                    Humidity: <strong>{weather.humidity}%</strong>, Wind:{" "}
                    <strong>{weather.wind}km/h</strong>
                  </p>
                </div>
                <div className="weather-app-temperature-container">
                  <img src={weather.iconUrl} alt="icon" className="weather-app-icon" />
                  <div className="weather-app-temperature">{weather.temperature}</div>
                  <div className="weather-app-unit">°C</div>
                </div>
              </div>

              <Forecast city={weather.city} />
            </>
          )}
        </div>
      </main>
    </>
  );
}

export default WeatherApp;
