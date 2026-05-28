import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatTemp, formatDate } from '../utils/formatters';
import { getWeatherInfo } from '../utils/openMeteoApi';

const ScrollRevealForecast = ({ forecast, unit }) => {
  const [visibleDays, setVisibleDays] = useState(7);
  const [selectedDay, setSelectedDay] = useState(null);
  const containerRef = useRef(null);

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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="weather-card mt-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <motion.h3 
          className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent"
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          📅 {forecast.daily.length}-Day Extended Forecast
        </motion.h3>
        <div className="flex gap-2 w-full sm:w-auto">
          <AnimatePresence>
            {visibleDays > 5 && (
              <motion.button
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={showLessDays}
                className="flex-grow sm:flex-grow-0 px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl transition-all text-xs font-bold shadow-sm"
              >
                Show Less
              </motion.button>
            )}
          </AnimatePresence>
          {visibleDays < forecast.daily.length && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={showMoreDays}
              className="flex-grow sm:flex-grow-0 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl transition-all text-xs font-bold shadow-sm"
            >
              Show More
            </motion.button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {forecast.daily.slice(0, visibleDays).map((day, index) => {
          const weatherInfo = getWeatherInfo(day.weather_code, true);
          const isSelected = selectedDay === index;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04, type: "spring" }}
              whileHover={{ scale: 1.03, y: -4 }}
              onClick={() => setSelectedDay(isSelected ? null : index)}
              className={`cursor-pointer text-center p-4 rounded-2xl transition-all border transform-style-3d select-none ${
                isSelected 
                  ? 'bg-blue-500/10 dark:bg-blue-400/10 border-blue-500/50 dark:border-blue-400/40 shadow-md ring-2 ring-blue-500/20' 
                  : 'bg-slate-100/40 dark:bg-slate-800/10 border-slate-200/60 dark:border-white/5 hover:bg-slate-200/50 dark:hover:bg-slate-800/25'
              }`}
            >
              <p className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                {index === 0 ? '📅 Today' : formatDate(new Date(day.date).getTime() / 1000)}
              </p>
              
              <div className="relative my-2 select-none">
                <div className="absolute inset-0 bg-blue-500/5 blur-xl rounded-full scale-110 -z-10" />
                <motion.img
                  whileHover={{ rotate: [0, 8, -8, 0], scale: 1.15 }}
                  transition={{ duration: 0.4 }}
                  src={`https://openweathermap.org/img/wn/${weatherInfo.icon}@2x.png`}
                  alt={weatherInfo.description}
                  className="w-16 h-16 mx-auto drop-shadow-sm pointer-events-none"
                />
              </div>
              
              <p className="text-xl font-black text-slate-800 dark:text-white leading-tight">
                {formatTemp(day.temp_max, unit)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                ↓ {formatTemp(day.temp_min, unit)}
              </p>
              
              <div className="flex justify-center gap-2 mt-3 text-[10px] text-slate-600 dark:text-slate-400 font-bold select-none border-t border-slate-200/40 dark:border-white/5 pt-2">
                <span className="flex items-center gap-0.5" title="Precipitation">
                  💧 {day.precipitation}%
                </span>
                <span className="flex items-center gap-0.5" title="Wind">
                  💨 {Math.round(day.wind_speed * 3.6)}k/h
                </span>
              </div>

              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-3 pt-3 border-t border-slate-200/50 dark:border-white/10 text-left"
                  >
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200 capitalize flex items-center gap-1.5">
                      <span>{weatherInfo.emoji}</span> {weatherInfo.description}
                    </p>
                    {day.uv_index_max && (
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                        ☀️ UV Max: {day.uv_index_max}
                      </p>
                    )}
                    {day.sunrise && (
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">
                        🌅 Sun: {new Date(day.sunrise).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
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
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={showMoreDays}
          className="mt-6 w-full py-3 text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg text-sm select-none"
        >
          Load More Days ({forecast.daily.length - visibleDays} remaining)
        </motion.button>
      )}
    </motion.div>
  );
};

export default ScrollRevealForecast;