# Weather App

A React app that looks up current weather conditions for any city, built with React + Vite and the free [Open-Meteo](https://open-meteo.com/) API (no API key required).

![Preview](public/preview.png)

## Features

- Search any city by name
- Displays current temperature, condition, humidity, and wind speed
- Weather icon and label derived from the WMO weather code
- Loading state while requests are in flight
- Friendly error message when a city isn't found

## Getting started

Clone the repo and install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`) in your browser.

## How it works

Open-Meteo's forecast endpoint only accepts coordinates, not city names, so fetching weather is a two-step process:

**1. Geocode the city name into coordinates:**

```js
const geoRes = await fetch(
  `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1`
);
const geoData = await geoRes.json();
const { latitude, longitude, name, country } = geoData.results[0];
```

**2. Fetch current weather for those coordinates:**

```js
const weatherRes = await fetch(
  `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
);
```

This resolve-then-fetch pattern (turn a human-readable identifier into something an API can use, then fetch the real data) is common across a lot of real-world APIs.

Weather conditions come back as numeric WMO codes (e.g. `0`, `61`, `95`). `WeatherCard.jsx` maps these to a readable label and emoji via a lookup table:

```js
const WEATHER_CODES = {
  0: { label: "Clear sky", icon: "☀️" },
  61: { label: "Slight rain", icon: "🌧️" },
  95: { label: "Thunderstorm", icon: "⛈️" },
  // ...
};
```

## Possible extensions

- 5-day forecast strip below the current conditions
- "Use my location" button via the browser's Geolocation API
- Toggle between °C and °F
- Recent search history
