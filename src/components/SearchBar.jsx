import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SearchBar = ({ onSearch, onUseLocation, recentSearches }) => {
  const [query, setQuery] = useState('');
  const [showRecent, setShowRecent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
      setShowRecent(false);
    }
  };

  const handleRecentClick = (city) => {
    onSearch(city);
    setShowRecent(false);
  };

  return (
    <div className="relative max-w-lg mx-auto mb-8 px-1">
      <div className="flex gap-3 items-stretch">
        <form onSubmit={handleSubmit} className="relative flex-grow">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowRecent(true)}
            onBlur={() => setTimeout(() => setShowRecent(false), 200)}
            placeholder="Search for a city..."
            className="w-full h-12 px-4 pl-11 pr-24 rounded-xl bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-300/40 dark:border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none transition-all shadow-md focus:shadow-lg focus:bg-white dark:focus:bg-slate-900 text-base font-medium"
          />
          <span className="absolute left-4 top-3.5 text-lg text-slate-400 dark:text-slate-500 select-none">
            🔍
          </span>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="absolute right-1.5 top-1.5 h-9 px-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg font-semibold transition-all shadow-sm active:scale-95 text-sm"
          >
            Search
          </motion.button>
        </form>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          type="button"
          onClick={onUseLocation}
          className="h-12 w-12 flex items-center justify-center bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-300/40 dark:border-white/10 rounded-xl hover:bg-white dark:hover:bg-slate-900/80 transition-all shadow-md group"
          title="Use my current location"
        >
          <span className="text-xl group-hover:scale-125 transition-transform duration-300 select-none">
            📍
          </span>
        </motion.button>
      </div>

      {/* Recent searches dropdown */}
      <AnimatePresence>
        {showRecent && recentSearches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-14 mt-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-xl shadow-xl z-20 border border-slate-200/80 dark:border-slate-800/80 overflow-hidden"
          >
            <div className="p-2">
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 px-3 py-2 uppercase tracking-wider select-none">
                Recent Searches
              </p>
              {recentSearches.map((city, index) => (
                <button
                  key={index}
                  onMouseDown={() => handleRecentClick(city)}
                  className="w-full text-left px-3 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-lg transition-colors text-slate-700 dark:text-slate-300 text-sm font-semibold flex items-center gap-2"
                >
                  <span className="text-slate-400">🕒</span> {city}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;