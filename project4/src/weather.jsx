
import { useState } from 'react';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  
  const mockWeather = {
    name: "Karachi",
    main: { temp: 30, humidity: 60 },
    weather: [{ main: "Sunny", description: "clear sky" }],
    wind: { speed: 12 }
  };

  const handleSearch = () => {
   
    if (city) {
        setWeather({ ...mockWeather, name: city });
    }
  };

  return (
    <div className="weather-card">
      <h2>Weather App</h2>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={handleSearch}>Get Weather</button>
      </div>

      {weather && (
        <div className="weather-info">
          <h3>{weather.name}</h3>
          <h1 className="temp">{weather.main.temp}°C</h1>
          <p className="condition">{weather.weather[0].main}</p>
          <div className="details">
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed} km/h</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;