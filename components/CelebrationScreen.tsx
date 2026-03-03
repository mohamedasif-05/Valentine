
import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

const CelebrationScreen: React.FC = () => {
  const [showHearts, setShowHearts] = useState(false);

  useEffect(() => {
    setShowHearts(true);

    // Continuous confetti
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const hearts = Array.from({ length: 40 }).map((_, i) => {
    const angle = (i / 40) * 360;
    const distance = 150 + Math.random() * 400;
    const x = Math.cos((angle * Math.PI) / 180) * distance;
    const y = Math.sin((angle * Math.PI) / 180) * distance;
    return { id: i, x, y, size: 24 + Math.random() * 24 };
  });

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Centered "tattaa" text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 2 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-[60]"
      >
        <span className="font-romantic text-5xl md:text-7xl text-pink-500 drop-shadow-[0_0_15px_rgba(236,72,153,0.4)]">
          tattaa👋🏼🐣
        </span>
      </motion.div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {showHearts && hearts.map((h) => (
          <div
            key={h.id}
            className="absolute animate-celebration"
            style={{
              '--tw-translate-x': `${h.x}px`,
              '--tw-translate-y': `${h.y}px`,
              fontSize: `${h.size}px`,
            } as any}
          >
            {['❤️', '💖', '💘', '✨', '🌸'][h.id % 5]}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CelebrationScreen;
