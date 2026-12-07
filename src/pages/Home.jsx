import { useState, useEffect } from "react";
import { CITIES, decodeWeatherCode } from "../data/cities";

export default function Home() {
  const [cityName, setCityName] = useState(CITIES[0].name);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState(() => localStorage.getItem("weather_unit") || "C");

  useEffect(() => {
    localStorage.setItem("weather_unit", unit);
  }, [unit]);

  useEffect(() => {
    const city = CITIES.find((c) => c.name === cityName) || CITIES[0];
    setLoading(true);
    setError("");
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`)
      .then((r) => {
        if (!r.ok) throw new Error("Failed to fetch");
        return r.json();
      })
      .then((d) =>
        setWeather({
          city: city.name,
          country: city.country,
          tempC: d.current.temperature_2m,
          humidity: d.current.relative_humidity_2m,
          wind: d.current.wind_speed_10m,
          condition: decodeWeatherCode(d.current.weather_code),
        })
      )
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [cityName]);

  const formatTemp = (c) =>
    unit === "F" ? `${((c * 9) / 5 + 32).toFixed(1)} \u00B0F` : `${c.toFixed(1)} \u00B0C`;

  return (
    <section className="page-container">
      <h1>Live Global Weather Dashboard</h1>
      <p className="subtitle">Select a city below to fetch real-time meteorological metrics.</p>
      <div className="controls-bar">
        <div className="control-group">
          <label htmlFor="city-select">Choose Location:</label>
          <select id="city-select" value={cityName} onChange={(e) => setCityName(e.target.value)}>
            {CITIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}, {c.country}
              </option>
            ))}
          </select>
        </div>
        <button type="button" className="unit-btn" onClick={() => setUnit((u) => (u === "C" ? "F" : "C"))}>
          Switch to {unit === "C" ? "Fahrenheit (\u00B0F)" : "Celsius (\u00B0C)"}
        </button>
      </div>
      {loading && <div className="status-box">Fetching live weather data...</div>}
      {error && <div className="status-box error">{error}</div>}
      {!loading && !error && weather && (
        <div className="weather-card">
          <div className="card-header">
            <h2>{weather.city}, {weather.country}</h2>
            <span className="badge">{weather.condition}</span>
          </div>
          <div className="metrics-grid">
            <div className="metric-item"><span className="metric-label">Temperature</span><span className="metric-value">{formatTemp(weather.tempC)}</span></div>
            <div className="metric-item"><span className="metric-label">Humidity</span><span className="metric-value">{weather.humidity}%</span></div>
            <div className="metric-item"><span className="metric-label">Condition</span><span className="metric-value">{weather.condition}</span></div>
            <div className="metric-item"><span className="metric-label">Wind Speed</span><span className="metric-value">{weather.wind} km/h</span></div>
          </div>
        </div>
      )}
    </section>
  );
}
