import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { formatTemp } from '../utils/formatters';

const StunningWeatherCard = ({ weather, cityInfo, unit, onUnitToggle }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showDetails, setShowDetails] = useState(false);
  const [isHome, setIsHome] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('homeLocation');
    if (saved) {
      const parsed = JSON.parse(saved);
      setIsHome(parsed.name === cityInfo.name);
    } else {
      setIsHome(false);
    }
  }, [cityInfo.name]);

  const handleSetDefault = () => {
    if (isHome) {
      toast.success(`🏠 ${cityInfo.name} is already your default Home!`);
      return;
    }
    
    localStorage.setItem('homeLocation', JSON.stringify({
      name: cityInfo.name,
      country: cityInfo.country,
      admin1: cityInfo.admin1,
      latitude: cityInfo.latitude,
      longitude: cityInfo.longitude
    }));
    setIsHome(true);
    toast.success(`🏠 ${cityInfo.name} saved as Default Home!`);
  };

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
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 90 }}
      className="weather-card max-w-2xl mx-auto mb-8"
    >
      {/* Header with time and location */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-5 border-b border-slate-200/50 dark:border-white/10">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1, type: "spring" }}
          className="w-full sm:w-auto"
        >
          <div className="flex flex-wrap gap-2 items-center mb-2 select-none">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400">
              📍 Live Weather
            </span>
            <button
              onClick={handleSetDefault}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold transition-all active:scale-95 cursor-pointer border ${
                isHome 
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' 
                  : 'bg-slate-100 hover:bg-emerald-500/10 dark:bg-slate-800 hover:dark:bg-emerald-400/10 text-slate-500 hover:text-emerald-600 hover:dark:text-emerald-400 border-slate-200 dark:border-slate-700 hover:border-emerald-300/40 hover:dark:border-emerald-500/30'
              }`}
              title={isHome ? "This is your default startup location" : "Set this city as your default home location on startup"}
            >
              {isHome ? '🏠 Default Home' : '🏠 Save as Home'}
            </button>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent break-words">
            {cityInfo.name}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 font-semibold text-sm mt-1">
            {cityInfo.admin1 ? `${cityInfo.admin1}, ` : ''}{cityInfo.country}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-500 dark:text-slate-400 text-xs mt-2 select-none">
            <p className="flex items-center gap-1">
              <span>📅</span> {currentTime.toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
              })}
            </p>
            <p className="flex items-center gap-1">
              <span>⏰</span> {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </p>
          </div>
        </motion.div>
        
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={onUnitToggle}
          className="px-4 py-2 self-start sm:self-center bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all"
        >
          {unit === 'C' ? 'Switch to °F' : 'Switch to °C'}
        </motion.button>
      </div>

      {/* Main Weather Display */}
      <div className="flex flex-col md:flex-row items-center justify-around gap-6 mb-8 py-4">
        <motion.div 
          className="relative select-none"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          {/* Pulsing light behind icon */}
          <div className="absolute inset-0 bg-blue-500/10 dark:bg-blue-400/5 blur-3xl rounded-full scale-125 -z-10" />
          <motion.img
            animate={{ 
              y: [0, -8, 0],
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            src={`https://openweathermap.org/img/wn/${weatherInfo.icon}@4x.png`}
            alt={weatherInfo.description}
            className="w-36 h-36 mx-auto drop-shadow-md"
          />
        </motion.div>
        
        <motion.div 
          className="text-center md:text-left"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-start justify-center md:justify-start">
            <span className="text-7xl sm:text-8xl font-black tracking-tighter text-slate-800 dark:text-white leading-none">
              {formatTemp(current.temperature, unit).replace(/[°CF]/g, '')}
            </span>
            <span className="text-3xl sm:text-4xl font-bold text-blue-500 dark:text-blue-400 mt-1 select-none">
              °{unit}
            </span>
          </div>
          <p className="text-xl sm:text-2xl text-slate-700 dark:text-slate-200 font-bold capitalize mt-3 flex items-center justify-center md:justify-start gap-2">
            <span className="text-2xl">{weatherInfo.emoji}</span>
            {weatherInfo.description}
          </p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 select-none font-medium">
            Feels like <span className="font-bold text-slate-700 dark:text-slate-300">{feelsLike}°{unit}</span>
          </p>
        </motion.div>
      </div>

      {/* Quick Stats Grid with robust contrast backdrops */}
      <motion.div 
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
          }
        }}
      >
        {[
          { icon: "💨", label: "Wind Speed", value: `${Math.round(current.wind_speed * 3.6)} km/h` },
          { icon: "💧", label: "Humidity", value: `${weather.hourly?.relative_humidity_2m?.[0] || 'N/A'}%` },
          { icon: "🌅", label: "Sunrise", value: sunrise },
          { icon: "🌇", label: "Sunset", value: sunset }
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            variants={{
              hidden: { y: 15, opacity: 0 },
              visible: { y: 0, opacity: 1 }
            }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="flex flex-col items-center p-3.5 bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/50 dark:border-white/5 rounded-2xl shadow-sm hover:shadow-md transition-all select-none"
          >
            <span className="text-3xl mb-2 filter drop-shadow-sm select-none">{stat.icon}</span>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">{stat.label}</p>
            <p className="font-bold text-slate-800 dark:text-slate-100 text-base">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Expand/Collapse details container */}
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => setShowDetails(!showDetails)}
        className="w-full py-3 text-center text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/20 rounded-xl transition-all font-bold border border-dashed border-blue-300/60 dark:border-blue-800/40 text-sm select-none"
      >
        {showDetails ? '▲ Hide Advanced Metrics' : '▼ Show Advanced Weather Metrics'}
      </motion.button>

      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-200/60 dark:border-white/10">
              <div className="p-3.5 bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/50 dark:border-white/5 rounded-2xl">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">☀️ UV Index</p>
                <p className="font-bold text-lg text-slate-800 dark:text-slate-100 mt-1">{todayData?.uv_index_max || 'N/A'}</p>
              </div>
              <div className="p-3.5 bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/50 dark:border-white/5 rounded-2xl">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">📊 Atmospheric Pressure</p>
                <p className="font-bold text-lg text-slate-800 dark:text-slate-100 mt-1">{Math.round(weather.hourly?.pressure_msl?.[0] || 1013)} hPa</p>
              </div>
              <div className="p-3.5 bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/50 dark:border-white/5 rounded-2xl">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">👁️ Visibility Range</p>
                <p className="font-bold text-lg text-slate-800 dark:text-slate-100 mt-1">{Math.round((weather.hourly?.visibility?.[0] || 10))} km</p>
              </div>
              <div className="p-3.5 bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/50 dark:border-white/5 rounded-2xl">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">🌡️ Dew Point</p>
                <p className="font-bold text-lg text-slate-800 dark:text-slate-100 mt-1">{weather.hourly?.apparent_temperature?.[0] || 'N/A'}°{unit}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default StunningWeatherCard;