import React from 'react';
import { formatTemp, formatDate } from '../utils/formatters';
import { motion } from 'framer-motion';

const ForecastStrip = ({ forecast, unit }) => {
  if (!forecast || !forecast.daily || forecast.daily.length === 0) return null;

  const getWeatherIconUrl = (iconCode) => {
    if (!iconCode) return '';
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <div className="weather-card mt-6">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
        5-Day Forecast
      </h3>
      <div className="grid grid-cols-5 gap-2">
        {forecast.daily.map((day, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="text-center p-3 hover:bg-white/20 dark:hover:bg-black/20 rounded-lg transition-all"
          >
            <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
              {formatDate(new Date(day.date).getTime() / 1000)}
            </p>
            <img
              src={getWeatherIconUrl(day.weather_info?.icon)}
              alt={day.weather_info?.description}
              className="w-12 h-12 mx-auto my-2"
            />
            <p className="text-lg font-bold text-gray-800 dark:text-white">
              {formatTemp(day.temp_max, unit)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              ↓ {formatTemp(day.temp_min, unit)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              💧 {day.precipitation}%
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ForecastStrip;