import React from 'react';
import { motion } from 'framer-motion';

const EnhancedBackground = ({ weatherCondition, isDark }) => {
  const getBackgroundStyle = () => {
    const condition = weatherCondition?.toLowerCase() || '';
    
    // Night mode special handling - rich and colorful deep tones
    if (isDark) {
      if (condition.includes('clear')) {
        return 'bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950';
      }
      if (condition.includes('cloud')) {
        return 'bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950';
      }
      if (condition.includes('rain')) {
        return 'bg-gradient-to-br from-slate-900 via-indigo-950 to-teal-950';
      }
      if (condition.includes('storm')) {
        return 'bg-gradient-to-br from-purple-950 via-slate-950 to-black';
      }
      return 'bg-gradient-to-br from-slate-900 via-blue-950 to-purple-950';
    }
    
    // Day mode - vibrant and bright
    if (condition.includes('clear') || condition.includes('sun')) {
      return 'bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400';
    }
    if (condition.includes('cloud')) {
      return 'bg-gradient-to-br from-slate-300 via-slate-400 to-slate-500';
    }
    if (condition.includes('rain') || condition.includes('drizzle')) {
      return 'bg-gradient-to-br from-slate-600 via-blue-600 to-indigo-600';
    }
    if (condition.includes('storm')) {
      return 'bg-gradient-to-br from-purple-700 via-slate-800 to-black';
    }
    if (condition.includes('snow')) {
      return 'bg-gradient-to-br from-blue-200 via-white to-blue-100';
    }
    
    return 'bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600';
  };

  const cond = weatherCondition?.toLowerCase() || '';

  return (
    <motion.div 
      className={`fixed inset-0 -z-10 transition-all duration-1000 ${getBackgroundStyle()}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      {/* Self-contained hardware-accelerated CSS animations tag to ensure 60fps/120fps performance */}
      <style>{`
        @keyframes rain-fall {
          0% { transform: translateY(-100px); }
          100% { transform: translateY(105vh); }
        }
        @keyframes snow-fall {
          0% { transform: translateY(-20px) rotate(0deg); }
          100% { transform: translateY(105vh) rotate(360deg); }
        }
        @keyframes float-sparkle {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0; }
          50% { transform: translateY(-60px) scale(1.15); opacity: 0.55; }
        }
        .rain-particle {
          position: absolute;
          background: rgba(255, 255, 255, 0.4);
          width: 1.2px;
          height: 25px;
          will-change: transform;
          animation: rain-fall 0.9s linear infinite;
        }
        .snow-particle {
          position: absolute;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 50%;
          will-change: transform;
          animation: snow-fall 4.2s linear infinite;
        }
        .float-particle {
          position: absolute;
          background: rgba(253, 224, 71, 0.35);
          border-radius: 50%;
          will-change: transform;
          animation: float-sparkle 4.5s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle background radial motion */}
      <motion.div 
        className="absolute inset-0 bg-black/15 select-none pointer-events-none"
        animate={{ 
          background: [
            'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.06) 0%, transparent 60%)',
            'radial-gradient(circle at 70% 60%, rgba(255,255,255,0.06) 0%, transparent 60%)',
            'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.06) 0%, transparent 60%)'
          ]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Optimized Rain effect (Compositor-Thread CSS animated, 0% CPU overhead) */}
      {cond.includes('rain') && (
        <div className="absolute inset-0 overflow-hidden select-none pointer-events-none">
          {[...Array(40)].map((_, i) => {
            const style = {
              left: `${Math.random() * 100}%`,
              animationDuration: `${0.7 + Math.random() * 0.4}s`,
              animationDelay: `${Math.random() * 1.5}s`
            };
            return (
              <div
                key={i}
                className="rain-particle"
                style={style}
              />
            );
          })}
        </div>
      )}

      {/* Optimized Snow effect (Compositor-Thread CSS animated, 0% CPU overhead) */}
      {cond.includes('snow') && (
        <div className="absolute inset-0 overflow-hidden select-none pointer-events-none">
          {[...Array(30)].map((_, i) => {
            const size = 3 + Math.random() * 4;
            const style = {
              left: `${Math.random() * 100}%`,
              width: `${size}px`,
              height: `${size}px`,
              animationDuration: `${3.2 + Math.random() * 1.8}s`,
              animationDelay: `${Math.random() * 3}s`
            };
            return (
              <div
                key={i}
                className="snow-particle"
                style={style}
              />
            );
          })}
        </div>
      )}

      {/* Floating clear sky sparkle particles (Compositor-Thread CSS animated, 0% CPU overhead) */}
      {cond.includes('clear') && !isDark && (
        <div className="absolute inset-0 overflow-hidden select-none pointer-events-none">
          {[...Array(18)].map((_, i) => {
            const size = 2.5 + Math.random() * 3.5;
            const style = {
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${size}px`,
              height: `${size}px`,
              animationDuration: `${4.0 + Math.random() * 2.0}s`,
              animationDelay: `${Math.random() * 3.5}s`
            };
            return (
              <div
                key={i}
                className="float-particle"
                style={style}
              />
            );
          })}
        </div>
      )}
    </motion.div>
  );
};

export default EnhancedBackground;