import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { useWeather } from './hooks/useWeather';
import { useLocation } from './hooks/useLocation';
import SearchBar from './components/SearchBar';
import StunningWeatherCard from './components/StunningWeatherCard';
import ScrollRevealForecast from './components/ScrollRevealForecast';
import RainPredictionCard from './components/RainPredictionCard';
import EnhancedBackground from './components/EnhancedBackground';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { motion, useScroll, useTransform } from 'framer-motion';

const AppContent = () => {
  const { isDark, toggleTheme } = useTheme();
  const { weather, cityInfo, loading, error, getWeather } = useWeather();
  const { getCurrentLocation, permissionDenied } = useLocation();
  const [unit, setUnit] = useState(() => localStorage.getItem('unit') || 'C');
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem('recentSearches');
    return saved ? JSON.parse(saved) : [];
  });
  const { scrollYProgress } = useScroll();
  const headerY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    // Check if there is a saved default home location in localStorage
    const saved = localStorage.getItem('homeLocation');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.latitude && parsed.longitude) {
          getWeather(parsed.latitude, parsed.longitude, true);
          toast.success(`🏠 Loaded Default Home: ${parsed.name}`);
          return;
        }
      } catch (e) {
        console.error("Failed to parse homeLocation:", e);
      }
    }

    // Auto-detect location on startup if no default home is saved
    if (!weather && !loading) {
      handleUseLocation();
    }
  }, []);

  const saveRecentSearch = (city) => {
    const updated = [city, ...recentSearches.filter(c => c !== city)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  const handleSearch = async (city) => {
    const result = await getWeather(city, null, false);
    if (result) {
      saveRecentSearch(city);
      toast.success(`📍 Weather updated for ${city}`);
    }
  };

  const handleUseLocation = async () => {
    try {
      const coords = await getCurrentLocation();
      if (coords) {
        const { lat, lon } = coords;
        const result = await getWeather(lat, lon, true);
        if (result) {
          saveRecentSearch(result.name);
        }
      }
    } catch (err) {
      // Rejections are passed as user-friendly strings from useLocation
      console.warn('Geolocation capture failed:', err);
    }
  };

  const handleUnitToggle = () => {
    const newUnit = unit === 'C' ? 'F' : 'C';
    setUnit(newUnit);
    localStorage.setItem('unit', newUnit);
    toast.success(`Switched to ${newUnit}°`);
  };

  const getWeatherCondition = () => {
    if (!weather?.current?.weather_info?.description) return null;
    const condition = weather.current.weather_info.description;
    if (condition.includes('Clear') || condition.includes('Sunny')) return 'Clear';
    if (condition.includes('Cloud')) return 'Clouds';
    if (condition.includes('Rain') || condition.includes('Drizzle')) return 'Rain';
    if (condition.includes('Snow')) return 'Snow';
    if (condition.includes('Thunder')) return 'Storm';
    return null;
  };

  return (
    <div className="min-h-screen transition-all duration-500 relative overflow-x-hidden">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: isDark ? '#1f2937' : '#fff',
            color: isDark ? '#fff' : '#1f2937',
          },
        }}
      />
      <EnhancedBackground weatherCondition={getWeatherCondition()} isDark={isDark} />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl relative z-10">
        <motion.div 
          className="flex flex-row justify-between items-center gap-4 mb-8 flex-wrap sm:flex-nowrap"
          style={{ y: headerY, opacity: headerOpacity }}
        >
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="flex-grow select-none"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 dark:from-yellow-300 dark:via-amber-400 dark:to-orange-400 bg-clip-text text-transparent drop-shadow-sm dark:drop-shadow-[0_0_25px_rgba(234,179,8,0.35)] leading-none select-none">
              WeatherWise 🌤️
            </h1>
            <p className="text-slate-900 dark:text-white/95 mt-2.5 text-sm sm:text-base md:text-lg font-extrabold transition-colors duration-500 drop-shadow-sm select-none">
              Your Personal Weather Companion
            </p>
          </motion.div>
          
          <motion.button
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-3.5 sm:p-4 rounded-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-md hover:bg-white dark:hover:bg-slate-900 border border-slate-300/40 dark:border-white/10 transition-all text-2xl sm:text-3xl shadow-md select-none"
          >
            {isDark ? '☀️' : '🌙'}
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          <SearchBar
            onSearch={handleSearch}
            onUseLocation={handleUseLocation}
            recentSearches={recentSearches}
          />
        </motion.div>

        {loading && <LoadingSpinner />}
        
        {error && !loading && permissionDenied && (
          <div className="text-center">
            <ErrorMessage 
              message="📍 Location access is disabled. Please enable location services in your browser or search for a city manually." 
              onRetry={() => handleUseLocation()} 
            />
          </div>
        )}
        
        {error && !loading && !permissionDenied && (
          <ErrorMessage message={error} onRetry={() => handleUseLocation()} />
        )}

        {weather && !loading && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              <div className="lg:col-span-2">
                <StunningWeatherCard
                  weather={weather}
                  cityInfo={cityInfo}
                  unit={unit}
                  onUnitToggle={handleUnitToggle}
                />
              </div>
              <div className="lg:col-span-1">
                <RainPredictionCard weather={weather} />
              </div>
            </div>
            <ScrollRevealForecast forecast={weather} unit={unit} />
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;