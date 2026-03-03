import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Heart {
  id: string;
  left: string;
  size: number;
  duration: number;
  opacity: number;
  sway: number;
  rotation: number;
  type: string;
  delay: number;
}

const BackgroundEffects: React.FC = () => {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const createHeart = useCallback((): Heart => {
    const id = Math.random().toString(36).substr(2, 9);
    const left = `${Math.random() * 100}%`;
    const size = 10 + Math.random() * 14; 
    const duration = 8 + Math.random() * 6; 
    const opacity = 0.3 + Math.random() * 0.4;
    const sway = (Math.random() - 0.5) * 80; 
    const rotation = (Math.random() - 0.5) * 45; 
    const types = ['❤️', '💖', '💕', '🌸', '✨'];
    const type = types[Math.floor(Math.random() * types.length)];
    const delay = Math.random() * 5;

    return { id, left, size, duration, opacity, sway, rotation, type, delay };
  }, []);

  useEffect(() => {
    const maxHearts = isMobile ? 12 : 25;
    const initialHearts = Array.from({ length: maxHearts }).map(() => createHeart());
    setHearts(initialHearts);

    const spawnInterval = setInterval(() => {
      setHearts((prev) => {
        if (prev.length >= maxHearts) {
          return [...prev.slice(1), createHeart()];
        }
        return [...prev, createHeart()];
      });
    }, 2000); // Slower spawn rate for better performance

    return () => clearInterval(spawnInterval);
  }, [createHeart, isMobile]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[0] select-none">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: '110vh', x: heart.left, opacity: 0, rotate: heart.rotation }}
            animate={{ 
              y: '-10vh', 
              opacity: [0, heart.opacity, heart.opacity, 0],
              x: `calc(${heart.left} + ${heart.sway}px)`,
              rotate: heart.rotation + (Math.random() > 0.5 ? 20 : -20)
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: heart.duration, 
              ease: "linear",
              times: [0, 0.1, 0.9, 1]
            }}
            className="absolute will-change-transform"
            style={{ fontSize: `${heart.size}px` }}
          >
            {heart.type}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default BackgroundEffects;
