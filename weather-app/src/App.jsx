import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [cityName, setCityName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (query.trim() === "") return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // Step 1: convert city name to coordinates
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found");
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // Step 2: fetch current weather for those coordinates
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
      );
      const weatherData = await weatherRes.json();

      setCityName(`${name}, ${country}`);
      setWeather(weatherData);
    } 
    catch (err) {
      setError(err.message);
    } 
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Weather App</h1>

        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={fetchWeather}
          placeholder="Enter a city name"
        />

        {loading && <Loader />}
        {error && <p className="error">{error}</p>}
        {!loading && !error && <WeatherCard data={weather} cityName={cityName} />}
      </div>
    </div>
  );
}