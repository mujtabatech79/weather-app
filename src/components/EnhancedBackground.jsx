import React from 'react';
import { motion } from 'framer-motion';

const EnhancedBackground = ({ weatherCondition, isDark }) => {
  const getBackgroundStyle = () => {
    const condition = weatherCondition?.toLowerCase() || '';
    
    // Night mode special handling - colorful instead of black/white
    if (isDark) {
      if (condition.includes('clear')) {
        return 'bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900';
      }
      if (condition.includes('cloud')) {
        return 'bg-gradient-to-br from-gray-800 via-blue-900 to-indigo-900';
      }
      if (condition.includes('rain')) {
        return 'bg-gradient-to-br from-gray-800 via-blue-800 to-teal-800';
      }
      if (condition.includes('storm')) {
        return 'bg-gradient-to-br from-purple-900 via-black to-slate-900';
      }
      return 'bg-gradient-to-br from-gray-800 via-blue-900 to-purple-900';
    }
    
    // Day mode
    if (condition.includes('clear') || condition.includes('sun')) {
      return 'bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400';
    }
    if (condition.includes('cloud')) {
      return 'bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500';
    }
    if (condition.includes('rain') || condition.includes('drizzle')) {
      return 'bg-gradient-to-br from-gray-600 via-blue-600 to-indigo-600';
    }
    if (condition.includes('storm')) {
      return 'bg-gradient-to-br from-purple-700 via-gray-800 to-black';
    }
    if (condition.includes('snow')) {
      return 'bg-gradient-to-br from-blue-200 via-white to-blue-100';
    }
    
    return 'bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600';
  };

  return (
    <motion.div 
      className={`fixed inset-0 -z-10 transition-all duration-1000 ${getBackgroundStyle()}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Animated gradient overlay */}
      <motion.div 
        className="absolute inset-0 bg-black/20"
        animate={{ 
          background: [
            'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)'
          ]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      
      {/* Weather particles */}
      {weatherCondition?.toLowerCase().includes('rain') && (
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(150)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white/40 w-0.5 h-6"
              initial={{ y: -100, x: Math.random() * 100 + '%' }}
              animate={{ y: '100vh' }}
              transition={{
                duration: 0.8 + Math.random() * 0.5,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "linear"
              }}
            />
          ))}
        </div>
      )}

      {/* Snow effect */}
      {weatherCondition?.toLowerCase().includes('snow') && (
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(100)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white/80 rounded-full w-2 h-2"
              initial={{ y: -100, x: Math.random() * 100 + '%' }}
              animate={{ 
                y: '100vh',
                x: [Math.random() * 100 + '%', Math.random() * 100 + '%']
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
              }}
            />
          ))}
        </div>
      )}

      {/* Floating particles for clear sky */}
      {weatherCondition?.toLowerCase().includes('clear') && !isDark && (
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-yellow-300/40 rounded-full"
              style={{
                width: 2 + Math.random() * 4,
                height: 2 + Math.random() * 4,
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%'
              }}
              animate={{
                y: [0, -50, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default EnhancedBackground;