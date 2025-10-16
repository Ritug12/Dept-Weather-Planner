import React from "react";
import normalizeWeather from "../utils/normalizeapi";
import "./WeatherBlock.css";

export default function WeatherBlock({ rawWeather }) {
  const w = normalizeWeather(rawWeather);
  console.log("w",w)
  if (!w) return <div className="weather-loading">Loading weather...</div>;

  return (
    <div className="weather-block">
      <div className="temp">{w.temperature}°</div>
      <div className="info">
        <h3>It’s currently around ~{w.temperature}° in the Netherlands</h3>
        <p>{w.description}</p>
      </div>
    </div>
  );
}
