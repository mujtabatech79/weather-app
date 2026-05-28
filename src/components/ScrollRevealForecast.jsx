import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { formatTemp, formatDate } from '../utils/formatters';
import { getWeatherInfo } from '../utils/openMeteoApi';

const ScrollRevealForecast = ({ forecast, unit }) => {
  const [visibleDays, setVisibleDays] = useState(7);
  const [selectedDay, setSelectedDay] = useState(null);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  if (!forecast || !forecast.daily || forecast.daily.length === 0) return null;

  const showMoreDays = () => {
    setVisibleDays(prev => Math.min(prev + 5, forecast.daily.length));
  };

  const showLessDays = () => {
    setVisibleDays(prev => Math.max(prev - 5, 5));
  };

  return (
    <motion.div 
      ref={containerRef}
      style={{ opacity, scale }}
      className="weather-card mt-6"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex justify-between items-center mb-6 flex-wrap gap-2">
        <motion.h3 
          className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          📅 {forecast.daily.length}-Day Forecast
        </motion.h3>
        <div className="flex gap-2">
          <AnimatePresence>
            {visibleDays > 5 && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={showLessDays}
                className="px-4 py-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-lg transition-all text-sm font-semibold shadow-lg"
              >
                Show Less
              </motion.button>
            )}
          </AnimatePresence>
          {visibleDays < forecast.daily.length && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={showMoreDays}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg transition-all text-sm font-semibold shadow-lg"
            >
              Show More
            </motion.button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {forecast.daily.slice(0, visibleDays).map((day, index) => {
          const weatherInfo = getWeatherInfo(day.weather_code, true);
          const isSelected = selectedDay === index;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, type: "spring" }}
              whileHover={{ scale: 1.05, y: -10, rotateX: 5 }}
              onClick={() => setSelectedDay(isSelected ? null : index)}
              className={`cursor-pointer text-center p-4 rounded-xl transition-all transform-style-3d ${
                isSelected 
                  ? 'bg-gradient-to-br from-blue-500/30 to-purple-500/30 shadow-2xl' 
                  : 'hover:bg-white/20 dark:hover:bg-black/20'
              }`}
            >
              <motion.p 
                className="text-sm font-bold text-gray-700 dark:text-gray-300"
                animate={{ scale: isSelected ? 1.1 : 1 }}
              >
                {index === 0 ? 'Today' : formatDate(new Date(day.date).getTime() / 1000)}
              </motion.p>
              
              <motion.img
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 20, 
                  repeat: Infinity,
                  ease: "linear"
                }}
                src={`https://openweathermap.org/img/wn/${weatherInfo.icon}@2x.png`}
                alt={weatherInfo.description}
                className="w-20 h-20 mx-auto my-2"
              />
              
              <motion.p 
                className="text-2xl font-bold text-gray-800 dark:text-white"
                animate={{ scale: isSelected ? 1.05 : 1 }}
              >
                {formatTemp(day.temp_max, unit)}
              </motion.p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                ↓ {formatTemp(day.temp_min, unit)}
              </p>
              
              <div className="flex justify-center gap-3 mt-3 text-xs">
                <motion.span 
                  className="flex items-center gap-1"
                  whileHover={{ scale: 1.1 }}
                  title="Precipitation"
                >
                  💧 {day.precipitation}%
                </motion.span>
                <motion.span 
                  className="flex items-center gap-1"
                  whileHover={{ scale: 1.1 }}
                  title="Wind"
                >
                  💨 {Math.round(day.wind_speed * 3.6)} km/h
                </motion.span>
              </div>

              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -20 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -20 }}
                    className="mt-4 pt-3 border-t border-white/20"
                  >
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {weatherInfo.emoji} {weatherInfo.description}
                    </p>
                    {day.uv_index_max && (
                      <motion.p 
                        className="text-xs mt-2"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        ☀️ UV Index: {day.uv_index_max}
                      </motion.p>
                    )}
                    {day.sunrise && (
                      <p className="text-xs mt-1">🌅 Sunrise: {new Date(day.sunrise).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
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
          className="mt-6 w-full py-3 text-center bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl"
        >
          Load More Days ({forecast.daily.length - visibleDays} remaining)
        </motion.button>
      )}
    </motion.div>
  );
};

export default ScrollRevealForecast;