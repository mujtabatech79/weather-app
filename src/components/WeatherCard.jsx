import React, { useState, useEffect } from 'react';
import { formatTemp, formatTime } from '../utils/formatters';

const WeatherCard = ({ weather, cityInfo, unit, onUnitToggle }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!weather) return null;

  const current = weather.current;
  const feelsLike = unit === 'C' 
    ? Math.round(current.temperature)
    : Math.round((current.temperature * 9/5) + 32);

  // Open-Meteo doesn't have humidity in current_weather by default,
  // but we can add it from hourly data if needed
  const getWeatherIconUrl = (iconCode) => {
    if (!iconCode) return '';
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <div className="weather-card max-w-md mx-auto transform transition-all duration-500 hover:scale-105">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
            {cityInfo?.name || 'Loading...'}, {cityInfo?.country || ''}
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            {currentTime.toLocaleTimeString()} • {currentTime.toLocaleDateString()}
          </p>
        </div>
        <button
          onClick={onUnitToggle}
          className="px-3 py-1 bg-white/30 dark:bg-black/30 rounded-lg hover:bg-white/50 transition-all"
        >
          {unit === 'C' ? '°C' : '°F'}
        </button>
      </div>

      <div className="text-center mb-6">
        <img
          src={getWeatherIconUrl(current.weather_info?.icon)}
          alt={current.weather_info?.description}
          className="w-24 h-24 mx-auto weather-icon-breathe"
        />
        <div className="text-6xl font-bold text-gray-800 dark:text-white mt-2">
          {formatTemp(current.temperature, unit)}
        </div>
        <p className="text-gray-600 dark:text-gray-300 capitalize mt-2">
          {current.weather_info?.description || 'Unknown'}
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Feels like {feelsLike}°{unit}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-3 bg-white/20 dark:bg-black/20 rounded-lg">
          <span className="text-2xl">💨</span>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Wind Speed</p>
            <p className="font-semibold text-gray-800 dark:text-white">
              {Math.round(current.wind_speed * 3.6)} km/h
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-white/20 dark:bg-black/20 rounded-lg">
          <span className="text-2xl">📅</span>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">5-Day Forecast</p>
            <p className="font-semibold text-gray-800 dark:text-white">
              Available below
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;