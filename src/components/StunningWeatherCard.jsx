import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { formatTemp, formatTime } from '../utils/formatters';

const StunningWeatherCard = ({ weather, cityInfo, unit, onUnitToggle }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showDetails, setShowDetails] = useState(false);
  const { scrollY } = useScroll();
  const cardY = useTransform(scrollY, [0, 500], [0, -50]);
  const cardOpacity = useTransform(scrollY, [0, 300], [1, 0.95]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!weather || !cityInfo) return null;

  const current = weather.current;
  const weatherInfo = current.weather_info;
  const feelsLike = unit === 'C' 
    ? Math.round(current.temperature)
    : Math.round((current.temperature * 9/5) + 32);

  const todayData = weather.daily?.[0];
  const sunrise = todayData?.sunrise ? new Date(todayData.sunrise).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A';
  const sunset = todayData?.sunset ? new Date(todayData.sunset).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A';

  return (
    <motion.div
      style={{ y: cardY, opacity: cardOpacity }}
      initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      className="weather-card max-w-2xl mx-auto transform"
    >
      {/* Header with time and location */}
      <div className="flex justify-between items-start mb-6">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            {cityInfo.name}, {cityInfo.country}
          </h2>
          {cityInfo.admin1 && (
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
              {cityInfo.admin1}
            </p>
          )}
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
            📅 {currentTime.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            ⏰ {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </p>
        </motion.div>
        
        <motion.button
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 0.5 }}
          onClick={onUnitToggle}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl"
        >
          {unit === 'C' ? '°C' : '°F'}
        </motion.button>
      </div>

      {/* Main Weather Display */}
      <motion.div 
        className="text-center mb-8"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 10 }}
      >
        <motion.img
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          src={`https://openweathermap.org/img/wn/${weatherInfo.icon}@4x.png`}
          alt={weatherInfo.description}
          className="w-40 h-40 mx-auto"
        />
        <motion.div 
          className="text-8xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 dark:from-yellow-400 dark:to-orange-400 bg-clip-text text-transparent mt-2"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {formatTemp(current.temperature, unit)}
        </motion.div>
        <motion.p 
          className="text-2xl text-gray-600 dark:text-gray-300 capitalize mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {weatherInfo.emoji} {weatherInfo.description}
        </motion.p>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Feels like {feelsLike}°{unit}
        </p>
      </motion.div>

      {/* Quick Stats Grid with Animations */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, staggerChildren: 0.1 }}
      >
        {[
          { icon: "💨", label: "Wind Speed", value: `${Math.round(current.wind_speed * 3.6)} km/h` },
          { icon: "💧", label: "Humidity", value: `${weather.hourly?.relative_humidity_2m?.[0] || 'N/A'}%` },
          { icon: "🌅", label: "Sunrise", value: sunrise },
          { icon: "🌇", label: "Sunset", value: sunset }
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 + idx * 0.1, type: "spring" }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="flex flex-col items-center p-3 bg-gradient-to-br from-white/30 to-white/10 dark:from-black/30 dark:to-black/10 rounded-xl backdrop-blur-sm"
          >
            <span className="text-4xl mb-2 animate-bounce">{stat.icon}</span>
            <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
            <p className="font-bold text-lg">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Expand/Collapse Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowDetails(!showDetails)}
        className="w-full py-2 text-center text-gray-600 dark:text-gray-300 hover:bg-white/10 rounded-lg transition-colors"
      >
        {showDetails ? '▼ Show Less' : '▶ Show More Details'}
      </motion.button>

      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mt-4 pt-4 border-t border-white/20"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-white/10 dark:bg-black/10 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-gray-400">☀️ UV Index</p>
                <p className="font-semibold text-lg">{todayData?.uv_index_max || 'N/A'}</p>
              </div>
              <div className="p-3 bg-white/10 dark:bg-black/10 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-gray-400">📊 Pressure</p>
                <p className="font-semibold text-lg">{Math.round(weather.hourly?.pressure_msl?.[0] || 1013)} hPa</p>
              </div>
              <div className="p-3 bg-white/10 dark:bg-black/10 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-gray-400">👁️ Visibility</p>
                <p className="font-semibold text-lg">{Math.round((weather.hourly?.visibility?.[0] || 10))} km</p>
              </div>
              <div className="p-3 bg-white/10 dark:bg-black/10 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-gray-400">🌡️ Dew Point</p>
                <p className="font-semibold text-lg">{weather.hourly?.dewpoint_2m?.[0] || 'N/A'}°{unit}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default StunningWeatherCard;