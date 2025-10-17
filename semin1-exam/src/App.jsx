import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  // ✅ Use your Vite API key from .env file
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  // ✅ Function to set dynamic background based on weather
  const getBackgroundColor = (condition) => {
    switch (condition) {
      case "Clear":
        return "#f7b733"; // sunny yellow
      case "Clouds":
        return "#4b79a1"; // cloudy blue-gray
      case "Rain":
        return "#283e51"; // dark blue rain
      case "Thunderstorm":
        return "#1f1c2c"; // stormy dark purple
      case "Snow":
        return "#83a4d4"; // snowy light blue
      case "Mist":
      case "Fog":
        return "#606c88"; // fog gray
      default:
        return "#222"; // default dark
    }
  };

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city) return;

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod === 200) {
        setWeatherData({
          temperature: data.main.temp,
          humidity: data.main.humidity,
          condition: data.weather[0].main,
          icon: data.weather[0].icon,
        });
        setError("");
      } else {
        setWeatherData(null);
        setError("City not found. Try again!");
      }
    } catch {
      setError("Failed to fetch weather data.");
      setWeatherData(null);
    }
  };

  // ✅ Determine background dynamically
  const bgColor = weatherData ? getBackgroundColor(weatherData.condition) : "#121212";

  return (
    <div
      style={{
        textAlign: "center",
        minHeight: "100vh",
        fontFamily: "Poppins, sans-serif",
        backgroundColor: bgColor,
        color: "#fff",
        transition: "background-color 0.5s ease",
        paddingTop: "60px",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>🌤 React Weather App</h1>

      <form onSubmit={fetchWeather}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #555",
            marginRight: "10px",
            width: "220px",
            backgroundColor: "#333",
            color: "#fff",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "12px 20px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Get Weather
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: "15px" }}>{error}</p>}

      {weatherData && (
        <div
          style={{
            marginTop: "30px",
            background: "rgba(0, 0, 0, 0.3)",
            padding: "25px",
            borderRadius: "15px",
            display: "inline-block",
            minWidth: "260px",
          }}
        >
          <h2>{city}</h2>
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`}
            alt="weather icon"
            style={{ width: "80px", height: "80px" }}
          />
          <p style={{ fontSize: "1.5rem", margin: "10px 0" }}>
            🌡 {weatherData.temperature}°C
          </p>
          <p>💧 Humidity: {weatherData.humidity}%</p>
          <p>☁ Condition: {weatherData.condition}</p>
        </div>
      )}
    </div>
  );
}

export default App;
