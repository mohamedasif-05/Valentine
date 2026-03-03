import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

interface TeddyKissScreenProps {
  onAccept: () => void;
}

const TeddyKissScreen: React.FC<TeddyKissScreenProps> = ({ onAccept }) => {
  const [noButtonPos, setNoButtonPos] = useState<{ x: number; y: number } | null>(null);
  const [isKissing, setIsKissing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  // Sync kissing animation cycle with a slight delay for the "touch" moment
  useEffect(() => {
    const interval = setInterval(() => {
      setIsKissing(true);
      setTimeout(() => setIsKissing(false), 2500);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleNoInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    if (!noButtonRef.current) return;

    const btnWidth = 120;
    const btnHeight = 50;
    const padding = 60;

    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;
    
    const newX = Math.max(padding, Math.random() * maxX);
    const newY = Math.max(padding, Math.random() * maxY);

    setNoButtonPos({ x: newX, y: newY });
  };

  const handleYesClick = () => {
    // Heart confetti burst
    const colors = ['#ec4899', '#f472b6', '#fb7185', '#ffffff'];
    
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
      scalar: 1.2
    });

    // Side bursts
    confetti({
      particleCount: 40,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: colors
    });
    confetti({
      particleCount: 40,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: colors
    });

    setTimeout(() => {
      onAccept();
    }, 1200);
  };

  return (
    <div 
      ref={containerRef} 
      className="flex flex-col items-center justify-center text-center space-y-16 w-full min-h-screen py-10 animate-in fade-in duration-1000 overflow-hidden"
    >
      {/* Teddy Kissing Centerpiece */}
      <div className="relative flex items-center justify-center h-64 w-full max-w-md">
        
        {/* Left Teddy */}
        <div className={`relative transition-all duration-[1200ms] cubic-bezier(0.4, 0, 0.2, 1) ${isKissing ? 'translate-x-10 rotate-[12deg] scale-110' : '-translate-x-8 rotate-0 scale-100'}`}>
          <span className="text-8xl md:text-9xl drop-shadow-xl select-none filter contrast-125">🧸</span>
          {/* Refined Blush */}
          <div className={`absolute top-[52%] right-6 w-5 h-4 bg-pink-400 rounded-full blur-[6px] transition-opacity duration-1000 ${isKissing ? 'opacity-80' : 'opacity-0'}`}></div>
        </div>

        {/* Kissing Effects - Tiny Glowing Heart */}
        <div className="relative w-4 flex flex-col items-center justify-center">
           {isKissing && (
             <div className="absolute top-[-10px] text-4xl kissing-heart select-none drop-shadow-[0_0_15px_rgba(255,105,180,0.9)] animate-pulse">
               ❤️
             </div>
           )}
        </div>

        {/* Right Teddy */}
        <div className={`relative transition-all duration-[1200ms] cubic-bezier(0.4, 0, 0.2, 1) transform -scale-x-100 ${isKissing ? 'translate-x-10 rotate-[12deg] scale-110' : '-translate-x-8 rotate-0 scale-100'}`}>
          <span className="text-8xl md:text-9xl drop-shadow-xl select-none filter contrast-125">🧸</span>
          {/* Refined Blush */}
          <div className={`absolute top-[52%] right-6 w-5 h-4 bg-pink-400 rounded-full blur-[6px] transition-opacity duration-1000 ${isKissing ? 'opacity-80' : 'opacity-0'}`}></div>
        </div>
      </div>

      {/* Romantic Confession Text */}
      <div className="space-y-4 max-w-2xl px-6">
        <h2 className="font-playful text-5xl md:text-6xl text-pink-600 confession-text leading-tight drop-shadow-sm select-none">
          Kuussuuu 🤌🏼 memories pakka pogaalaaamaahh 🫳🏻🎀
        </h2>
        <p className="font-modern font-semibold text-pink-400 text-lg md:text-xl tracking-wide opacity-80 animate-pulse">
          Every second with you feels like a beautiful dream...
        </p>
      </div>

      {/* Interactive Buttons */}
      <div className="flex flex-col items-center gap-12 pt-4 w-full relative">
        <button
          onClick={handleYesClick}
          className="relative group bg-gradient-to-r from-pink-400 to-pink-500 text-white font-bold py-5 px-16 rounded-full shadow-[0_10px_35px_-5px_rgba(236,72,153,0.5)] transition-all duration-300 hover:scale-110 active:scale-95 z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <span className="relative z-20 flex items-center gap-2 text-xl tracking-wider">
            Yes😁
          </span>
        </button>

        <button
          ref={noButtonRef}
          onMouseEnter={handleNoInteraction}
          onTouchStart={handleNoInteraction}
          style={noButtonPos ? {
            position: 'fixed',
            left: `${noButtonPos.x}px`,
            top: `${noButtonPos.y}px`,
            transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
            zIndex: 100
          } : {
            position: 'relative',
            zIndex: 5
          }}
          className="glass-btn text-pink-400 font-semibold py-3 px-10 rounded-full flex items-center gap-2 opacity-90 hover:text-pink-600 animate-bounce transition-colors"
        >
          NO 😏
        </button>
      </div>

      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-pink-100/10 to-transparent pointer-events-none -z-10"></div>
    </div>
  );
};

export default TeddyKissScreen;