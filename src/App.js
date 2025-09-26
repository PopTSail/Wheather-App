import React from "react";
import { useState, useEffect } from "react";
import {Home} from './pages/Home/components/Home';
import Header from "./pages/shared/header/Header";

const API_KEY = "273b18d4b700cd88a1f0c3bcb3ee7b9d"

function App() {
  const [city, setCity] = useState("Санкт-Петербург");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ru`
        );
        const data = await res.json();
        setWeather(data);

        const resForecast = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=ru`
        );
        const forecastData = await resForecast.json();
        setForecast(forecastData);
      } catch (err) {
        console.error("Ошибка загрузки данных:", err);
      }
    }

    fetchWeather();
  }, [city]);

  if (!weather || !forecast) {
    return <div style={{ textAlign: "center", marginTop: 50 }}>Загрузка...</div>;
  }

  return (
      <div className="App">
        <Header setCity={setCity}/>
        <Home weather={weather} forecast={forecast} />
      </div>
  );
}

export default App;
