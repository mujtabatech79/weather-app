import React, { useState } from 'react';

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
    <div className="relative max-w-md mx-auto mb-6">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowRecent(true)}
          onBlur={() => setTimeout(() => setShowRecent(false), 200)}
          placeholder="Search for a city..."
          className="w-full px-4 py-3 pl-12 pr-24 rounded-xl bg-white/20 dark:bg-black/30 backdrop-blur-md border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
        />
        <span className="absolute left-4 top-3.5 text-xl">🔍</span>
        <button
          type="submit"
          className="absolute right-2 top-2 px-4 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
        >
          Search
        </button>
      </form>

      <button
        onClick={onUseLocation}
        className="absolute right-20 top-2 p-1.5 hover:bg-white/20 rounded-lg transition-colors"
        title="Use my location"
      >
        <span className="text-xl">📍</span>
      </button>

      {/* Recent searches dropdown */}
      {showRecent && recentSearches.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md rounded-xl shadow-xl z-10 border border-gray-200 dark:border-gray-700">
          <div className="p-2">
            <p className="text-xs text-gray-500 dark:text-gray-400 px-3 py-1">Recent Searches</p>
            {recentSearches.map((city, index) => (
              <button
                key={index}
                onClick={() => handleRecentClick(city)}
                className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-700 dark:text-gray-300"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;