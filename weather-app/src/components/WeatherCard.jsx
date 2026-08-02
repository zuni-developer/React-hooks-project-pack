const WEATHER_CODES = {
  0: { label: "Clear sky", icon: "☀️" },
  1: { label: "Mainly clear", icon: "🌤️" },
  2: { label: "Partly cloudy", icon: "⛅" },
  3: { label: "Overcast", icon: "☁️" },
  45: { label: "Fog", icon: "🌫️" },
  48: { label: "Depositing rime fog", icon: "🌫️" },
  51: { label: "Light drizzle", icon: "🌦️" },
  61: { label: "Slight rain", icon: "🌧️" },
  63: { label: "Moderate rain", icon: "🌧️" },
  65: { label: "Heavy rain", icon: "🌧️" },
  71: { label: "Slight snow", icon: "🌨️" },
  80: { label: "Rain showers", icon: "🌦️" },
  95: { label: "Thunderstorm", icon: "⛈️" },
};

function getWeatherInfo(code) {
  return WEATHER_CODES[code] || { label: "Unknown", icon: "🌡️" };
}

export default function WeatherCard({ data, cityName }) {
  if (!data) return null;

  const { temperature_2m, wind_speed_10m, weather_code, relative_humidity_2m } =
    data.current;
  const { label, icon } = getWeatherInfo(weather_code);

  return (
    <div className="weather-card">
      <p className="city-name">{cityName}</p>
      <div className="weather-icon">{icon}</div>
      <p className="temperature">{Math.round(temperature_2m)}°C</p>
      <p className="condition">{label}</p>

      <div className="stats">
        <div>
          <strong>{relative_humidity_2m}%</strong>
          <span>Humidity</span>
        </div>
        <div>
          <strong>{Math.round(wind_speed_10m)} km/h</strong>
          <span>Wind</span>
        </div>
      </div>
    </div>
  );
}