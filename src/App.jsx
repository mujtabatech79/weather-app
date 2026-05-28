import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { useWeather } from './hooks/useWeather';
import { useLocation } from './hooks/useLocation';
import SearchBar from './components/SearchBar';
import StunningWeatherCard from './components/StunningWeatherCard';
import ScrollRevealForecast from './components/ScrollRevealForecast';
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
    // Auto-detect location on startup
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
      const { lat, lon } = await getCurrentLocation();
      const result = await getWeather(lat, lon, true);
      if (result) {
        saveRecentSearch(result.name);
      }
    } catch (err) {
      if (permissionDenied) {
        // Try to load default city
        toast.error('Please enable location services or search for a city manually');
      }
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
          className="flex justify-between items-center mb-8"
          style={{ y: headerY, opacity: headerOpacity }}
        >
          <motion.div
            initial={{ x: -100, opacity: 0, rotate: -10 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent drop-shadow-lg">
              WeatherWise 🌤️
            </h1>
            <p className="text-white/80 mt-2 text-lg">Your Personal Weather Companion</p>
          </motion.div>
          
          <motion.button
            initial={{ x: 100, opacity: 0, rotate: 180 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            whileHover={{ scale: 1.2, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-4 rounded-full bg-white/20 dark:bg-black/30 backdrop-blur-md hover:bg-white/30 transition-all text-3xl shadow-xl"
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
          <>
            <StunningWeatherCard
              weather={weather}
              cityInfo={cityInfo}
              unit={unit}
              onUnitToggle={handleUnitToggle}
            />
            <ScrollRevealForecast forecast={weather} unit={unit} />
          </>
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