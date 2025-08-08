import React, { useEffect, useState } from "react";
import axios from "axios";

function Forecast({ city }) {
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    if (!city) return;

    const apiKey = "b855321796285d566b1c9d1c9797b41d";

    // Step 1: Get lat & lon for the city
    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)
      .then((res) => {
        const { lat, lon } = res.data.coord;

        // Step 2: Get daily forecast using One Call API
        return axios.get(
          `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,hourly,alerts&units=metric&appid=${apiKey}`
        );
      })
      .then((res) => {
        setForecast(res.data.daily.slice(0, 6)); // first 6 days
      })
      .catch((err) => {
        console.error(err);
      });
  }, [city]);

  function formatDay(timestamp) {
    const date = new Date(timestamp * 1000);
    return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][date.getDay()];
  }

  return (
    <div className="weather-forecast">
      {forecast.map((day, index) => (
        <div className="weather-forecast-day" key={index}>
          <div className="weather-forecast-date">{formatDay(day.dt)}</div>
          <img
            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
            className="weather-forecast-icon"
            alt={day.weather[0].description}
          />
          <div className="weather-forecast-temperatures">
            <div className="weather-forecast-temperature">
              <strong>{Math.round(day.temp.max)}º</strong>
            </div>
            <div className="weather-forecast-temperature">
              {Math.round(day.temp.min)}º
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Forecast;
