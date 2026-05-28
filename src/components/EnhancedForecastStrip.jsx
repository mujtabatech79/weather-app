import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatTemp, formatDate } from '../utils/formatters';
import { getWeatherInfo } from '../utils/openMeteoApi';

const EnhancedForecastStrip = ({ forecast, unit }) => {
  const [visibleDays, setVisibleDays] = useState(7);
  const [selectedDay, setSelectedDay] = useState(null);

  if (!forecast || !forecast.daily || forecast.daily.length === 0) return null;

  const showMoreDays = () => {
    setVisibleDays(prev => Math.min(prev + 5, forecast.daily.length));
  };

  const showLessDays = () => {
    setVisibleDays(prev => Math.max(prev - 5, 5));
  };

  return (
    <motion.div 
      className="weather-card mt-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
          📅 {forecast.daily.length}-Day Forecast
        </h3>
        <div className="flex gap-2">
          {visibleDays > 5 && (
            <button
              onClick={showLessDays}
              className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-colors text-sm"
            >
              Show Less
            </button>
          )}
          {visibleDays < forecast.daily.length && (
            <button
              onClick={showMoreDays}
              className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm"
            >
              Show More
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {forecast.daily.slice(0, visibleDays).map((day, index) => {
          const weatherInfo = getWeatherInfo(day.weather_code, true);
          const isSelected = selectedDay === index;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              onClick={() => setSelectedDay(isSelected ? null : index)}
              className={`cursor-pointer text-center p-4 rounded-xl transition-all ${
                isSelected 
                  ? 'bg-blue-500/30 dark:bg-blue-500/40 shadow-lg' 
                  : 'hover:bg-white/20 dark:hover:bg-black/20'
              }`}
            >
              <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
                {index === 0 ? 'Today' : formatDate(new Date(day.date).getTime() / 1000)}
              </p>
              
              <img
                src={`https://openweathermap.org/img/wn/${weatherInfo.icon}@2x.png`}
                alt={weatherInfo.description}
                className="w-16 h-16 mx-auto my-2"
              />
              
              <p className="text-xl font-bold text-gray-800 dark:text-white">
                {formatTemp(day.temp_max, unit)}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                ↓ {formatTemp(day.temp_min, unit)}
              </p>
              
              <div className="flex justify-center gap-2 mt-2 text-xs">
                <span title="Precipitation">💧 {day.precipitation}%</span>
                <span title="Wind">💨 {Math.round(day.wind_speed * 3.6)} km/h</span>
              </div>

              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 pt-3 border-t border-white/20"
                  >
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {weatherInfo.description}
                    </p>
                    {day.uv_index_max && (
                      <p className="text-xs mt-1">☀️ UV Index: {day.uv_index_max}</p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {visibleDays < forecast.daily.length && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={showMoreDays}
          className="mt-4 w-full py-2 text-center text-blue-500 hover:text-blue-600 font-semibold transition-colors"
        >
          Load More Days ({forecast.daily.length - visibleDays} remaining)
        </motion.button>
      )}
    </motion.div>
  );
};

export default EnhancedForecastStrip;