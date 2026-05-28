import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatTemp, formatTime } from '../utils/formatters';
import { getWeatherInfo } from '../utils/openMeteoApi';

const EnhancedWeatherCard = ({ weather, cityInfo, unit, onUnitToggle }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!weather || !cityInfo) return null;

  const current = weather.current;
  const weatherInfo = getWeatherInfo(current.weather_code, true);
  const feelsLike = unit === 'C' 
    ? Math.round(current.temperature)
    : Math.round((current.temperature * 9/5) + 32);

  // Get today's sunrise/sunset if available
  const todayData = weather.daily?.[0];
  const sunrise = todayData?.sunrise ? new Date(todayData.sunrise).toLocaleTimeString() : 'N/A';
  const sunset = todayData?.sunset ? new Date(todayData.sunset).toLocaleTimeString() : 'N/A';
  const uvIndex = todayData?.uv_index_max || 'N/A';

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
      className="weather-card max-w-2xl mx-auto transform transition-all duration-500 hover:scale-105"
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
            {cityInfo.name}, {cityInfo.country}
          </h2>
          {cityInfo.admin1 && (
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {cityInfo.admin1}
            </p>
          )}
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            {currentTime.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </motion.div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onUnitToggle}
          className="px-4 py-2 bg-white/30 dark:bg-black/30 rounded-full hover:bg-white/50 transition-all font-bold text-lg"
        >
          {unit === 'C' ? '°C' : '°F'}
        </motion.button>
      </div>

      {/* Main Weather Display */}
      <motion.div 
        className="text-center mb-8"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      >
        <img
          src={`https://openweathermap.org/img/wn/${weatherInfo.icon}@4x.png`}
          alt={weatherInfo.description}
          className="w-32 h-32 mx-auto animate-bounce-slow"
        />
        <div className="text-7xl font-bold text-gray-800 dark:text-white mt-2">
          {formatTemp(current.temperature, unit)}
        </div>
        <p className="text-xl text-gray-600 dark:text-gray-300 capitalize mt-2">
          {weatherInfo.description}
        </p>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Feels like {feelsLike}°{unit}
        </p>
      </motion.div>

      {/* Quick Stats Grid */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex flex-col items-center p-3 bg-white/20 dark:bg-black/20 rounded-xl">
          <span className="text-3xl mb-2">💨</span>
          <p className="text-sm text-gray-500 dark:text-gray-400">Wind Speed</p>
          <p className="font-bold text-lg">{Math.round(current.wind_speed * 3.6)} km/h</p>
        </div>

        <div className="flex flex-col items-center p-3 bg-white/20 dark:bg-black/20 rounded-xl">
          <span className="text-3xl mb-2">💧</span>
          <p className="text-sm text-gray-500 dark:text-gray-400">Humidity</p>
          <p className="font-bold text-lg">{weather.hourly?.relative_humidity_2m?.[0] || 'N/A'}%</p>
        </div>

        <div className="flex flex-col items-center p-3 bg-white/20 dark:bg-black/20 rounded-xl">
          <span className="text-3xl mb-2">🌅</span>
          <p className="text-sm text-gray-500 dark:text-gray-400">Sunrise</p>
          <p className="font-bold text-sm">{sunrise}</p>
        </div>

        <div className="flex flex-col items-center p-3 bg-white/20 dark:bg-black/20 rounded-xl">
          <span className="text-3xl mb-2">🌇</span>
          <p className="text-sm text-gray-500 dark:text-gray-400">Sunset</p>
          <p className="font-bold text-sm">{sunset}</p>
        </div>
      </motion.div>

      {/* Expandable Details */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        onClick={() => setShowDetails(!showDetails)}
        className="w-full py-2 text-center text-gray-600 dark:text-gray-300 hover:bg-white/10 rounded-lg transition-colors"
      >
        {showDetails ? '▼ Show Less' : '▶ Show More Details'}
      </motion.button>

      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-white/20"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="p-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">UV Index</p>
                <p className="font-semibold">{uvIndex}</p>
              </div>
              <div className="p-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Pressure</p>
                <p className="font-semibold">{weather.hourly?.pressure_msl?.[0] || 'N/A'} hPa</p>
              </div>
              <div className="p-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Visibility</p>
                <p className="font-semibold">{weather.hourly?.visibility?.[0] || '10+'} km</p>
              </div>
              <div className="p-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Dew Point</p>
                <p className="font-semibold">{weather.hourly?.dewpoint_2m?.[0] || 'N/A'}°{unit}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default EnhancedWeatherCard;