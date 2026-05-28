import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FloatingParticles = ({ weatherCondition }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const particleCount = 50;
    const newParticles = Array.from({ length: particleCount }, () => ({
      id: Math.random(),
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 6,
      duration: 5 + Math.random() * 10,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  const getParticleColor = () => {
    const condition = weatherCondition?.toLowerCase() || '';
    if (condition.includes('clear')) return 'bg-yellow-400/30';
    if (condition.includes('cloud')) return 'bg-gray-400/30';
    if (condition.includes('rain')) return 'bg-blue-400/30';
    if (condition.includes('snow')) return 'bg-white/50';
    return 'bg-white/20';
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute rounded-full ${getParticleColor()}`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;