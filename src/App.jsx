import { useState } from "react";
import WeatherCard from "./components/WeatherCard.jsx";

const GEO_BASE = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_BASE = "https://api.open-meteo.com/v1/forecast";

const weatherCodeMap = {
  0: { label: "Clear sky", icon: "☀️" },
  1: { label: "Mainly clear", icon: "🌤️" },
  2: { label: "Partly cloudy", icon: "⛅" },
  3: { label: "Overcast", icon: "☁️" },
  45: { label: "Fog", icon: "🌫️" },
  48: { label: "Fog", icon: "🌫️" },
  51: { label: "Light drizzle", icon: "🌦️" },
  53: { label: "Drizzle", icon: "🌦️" },
  55: { label: "Heavy drizzle", icon: "🌧️" },
  61: { label: "Light rain", icon: "🌧️" },
  63: { label: "Rain", icon: "🌧️" },
  65: { label: "Heavy rain", icon: "🌧️" },
  71: { label: "Snow", icon: "🌨️" },
  73: { label: "Snow", icon: "🌨️" },
  75: { label: "Heavy snow", icon: "❄️" },
  80: { label: "Rain showers", icon: "🌧️" },
  81: { label: "Rain showers", icon: "🌧️" },
  82: { label: "Heavy showers", icon: "⛈️" },
  95: { label: "Thunderstorm", icon: "⛈️" },
};

function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (event) => {
    event.preventDefault();
    if (!city.trim()) {
      setError("Please enter a city name.");
      setData(null);
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const geoUrl = `${GEO_BASE}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
      const geoRes = await fetch(geoUrl);
      if (!geoRes.ok) throw new Error("City not found.");
      const geoJson = await geoRes.json();
      const location = geoJson.results?.[0];
      if (!location) throw new Error("City not found.");

      const { latitude, longitude, name, country } = location;
      const wxUrl = `${WEATHER_BASE}?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`;
      const wxRes = await fetch(wxUrl);
      if (!wxRes.ok) throw new Error("Unable to fetch weather.");
      const wxJson = await wxRes.json();
      const current = wxJson.current_weather;
      if (!current) throw new Error("Weather data unavailable.");

      const mapped = weatherCodeMap[current.weathercode] || { label: "Unknown", icon: "ℹ️" };
      setData({
        name: name || city,
        country,
        temp: Math.round(current.temperature),
        description: mapped.label,
        icon: mapped.icon,
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shell simple">
      <h1 className="title">Weather</h1>
      <form className="search" onSubmit={fetchWeather}>
        <input
          type="text"
          placeholder="Enter a city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          aria-label="City name"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </button>
      </form>
      {error && <div className="alert">{error}</div>}

      <div className="content">
        {loading && <div className="placeholder">Fetching weather...</div>}
        {!loading && data && <WeatherCard data={data} />}
        {!loading && !data && !error && (
          <div className="placeholder">Search for a city to see the weather.</div>
        )}
      </div>
    </div>
  );
}

export default App;
