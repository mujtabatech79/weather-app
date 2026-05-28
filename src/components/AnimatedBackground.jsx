import React from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = ({ weatherCondition, isDark }) => {
  const getBackgroundStyle = () => {
    const condition = weatherCondition?.toLowerCase() || '';
    
    if (condition.includes('clear') || condition.includes('sun')) {
      return isDark 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900'
        : 'bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400';
    }
    if (condition.includes('cloud')) {
      return isDark
        ? 'bg-gradient-to-br from-gray-800 via-gray-700 to-gray-600'
        : 'bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500';
    }
    if (condition.includes('rain') || condition.includes('drizzle')) {
      return isDark
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900'
        : 'bg-gradient-to-br from-gray-600 via-blue-600 to-indigo-600';
    }
    if (condition.includes('storm')) {
      return 'bg-gradient-to-br from-purple-900 via-gray-900 to-black';
    }
    if (condition.includes('snow')) {
      return isDark
        ? 'bg-gradient-to-br from-gray-800 via-blue-800 to-cyan-800'
        : 'bg-gradient-to-br from-blue-200 via-white to-blue-100';
    }
    
    return isDark
      ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-black'
      : 'bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600';
  };

  return (
    <motion.div 
      className={`fixed inset-0 -z-10 transition-all duration-1000 ${getBackgroundStyle()}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-black/20 animate-pulse-slow" />
      
      {/* Weather particles */}
      {weatherCondition?.toLowerCase().includes('rain') && (
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(100)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white/30 w-0.5 h-4"
              initial={{ y: -20, x: Math.random() * 100 + '%' }}
              animate={{ y: '100vh' }}
              transition={{
                duration: 0.5 + Math.random(),
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "linear"
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default AnimatedBackground;