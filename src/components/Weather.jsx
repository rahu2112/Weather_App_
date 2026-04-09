import { useState } from "react";
import axios from "axios";
import "./Weather.css";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "8fb2cd5477611284941979bc87cbbd27";

  const getWeather = async () => {
    if (!city) return;

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(res.data);
    } catch {
      setError("City not found");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") getWeather();
  };

  const getEmoji = () => {
    if (!weather || !weather.weather) return "⛅";

    const main = weather.weather[0].main.toLowerCase();

    if (main.includes("clear")) return "☀️";
    if (main.includes("cloud")) return "⛅";
    if (main.includes("rain") || main.includes("drizzle")) return "🌧️";
    if (main.includes("snow")) return "❄️";
    if (main.includes("thunder")) return "⛈️";
    if (main.includes("fog") || main.includes("mist")) return "🌫️";

    return "🌤";
  };

  const getBg = () => {
    if (!weather || !weather.weather) return "bg-default";

    const main = weather.weather[0].main.toLowerCase();

    if (main.includes("clear")) return "bg-clear";
    if (main.includes("cloud")) return "bg-cloud";
    if (main.includes("rain")) return "bg-rain";
    if (main.includes("snow")) return "bg-snow";
    if (main.includes("thunder")) return "bg-thunder";

    return "bg-default";
  };

  return (
    <div className={`app ${getBg()}`}>
      <div className="card">

        <div className="header">
          <div className="header-emoji">🌍</div>
          <h1>WeatherCheck</h1>
          <p>Real-time weather at your fingertips</p>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={getWeather}>Check →</button>
        </div>

        {loading && (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <span>Fetching weather...</span>
          </div>
        )}

        {error && <div className="error-msg">⚠️ {error}</div>}

        {weather && (
          <div className="result">
            <h2>
              {weather.name}{" "}
              <span className="country">{weather.sys.country}</span>
            </h2>

            <div className="temp">
              <span className="emoji">{getEmoji()}</span>
              <h1>
                {Math.round(weather.main.temp)}
                <sup>°C</sup>
              </h1>
            </div>

            <p className="condition">
              {weather.weather[0].description}
            </p>

            <div className="grid">
              <div className="box">
                🌡️ <strong>{Math.round(weather.main.feels_like)}°C</strong>
                <p>Feels Like</p>
              </div>

              <div className="box">
                💧 <strong>{weather.main.humidity}%</strong>
                <p>Humidity</p>
              </div>

              <div className="box">
                💨 <strong>{Math.round(weather.wind.speed * 3.6)}</strong>
                <p>km/h Wind</p>
              </div>

              <div className="box">
                👁 <strong>{(weather.visibility / 1000).toFixed(1)}</strong>
                <p>km Visibility</p>
              </div>
            </div>

            <div className="minmax">
              <span>↓ {Math.round(weather.main.temp_min)}°C</span>
              <div className="minmax-divider"></div>
              <span>↑ {Math.round(weather.main.temp_max)}°C</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Weather;