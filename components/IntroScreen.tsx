
import React, { useState, useEffect } from 'react';

interface IntroScreenProps {
  onComplete: () => void;
}

const IntroScreen: React.FC<IntroScreenProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'LOADING' | 'NAME'>('LOADING');
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Sequence timing
    const timers = [
      setTimeout(() => setStage('NAME'), 2000),
      setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 1000);
      }, 5500),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className={`flex flex-col items-center justify-center text-center space-y-12 min-h-screen w-full px-6 relative overflow-hidden bg-[#fffafa] transition-opacity duration-1000 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
      {/* Stage 1: Loading */}
      {stage === 'LOADING' && (
        <div className="animate-zoom-in flex flex-col items-center">
          <div className="relative mb-10">
            <div className="absolute inset-0 bg-pink-200/40 rounded-full blur-3xl animate-pulse scale-[2]"></div>
            <div className="relative text-8xl animate-bounce" style={{ animationDuration: '3s' }}>💝</div>
          </div>
          <p className="font-romantic text-5xl text-pink-400 animate-pulse tracking-wide">
            Something beautiful is coming...
          </p>
          <p className="font-playful text-2xl text-pink-300/80 italic mt-4 animate-fade-in-up">
            "I want to gently place tiny kisses upon your cheeks"
          </p>
        </div>
      )}

      {/* Stage 2: Name Fades In */}
      {stage === 'NAME' && (
        <div className="relative flex flex-col items-center space-y-12">
          <div className="relative">
            {/* Small hearts around the name */}
            <div className="absolute -top-16 -left-16 text-5xl animate-bounce opacity-60" style={{ animationDelay: '0.2s' }}>✨</div>
            <div className="absolute -top-10 -right-20 text-6xl animate-pulse opacity-70">💖</div>
            <div className="absolute -bottom-12 -left-12 text-4xl animate-bounce opacity-50" style={{ animationDelay: '0.5s' }}>🌸</div>
            <div className="absolute -bottom-16 -right-10 text-5xl animate-pulse opacity-60" style={{ animationDelay: '0.8s' }}>✨</div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-pink-100/20 blur-3xl rounded-full -z-10"></div>
            
            <h1 className="font-romantic text-9xl md:text-[12rem] text-pink-600 drop-shadow-2xl animate-slide-up-slow select-none">
              Dharshuu
            </h1>
          </div>
        </div>
      )}

      {/* Background soft glow */}
      <div className="fixed inset-0 bg-gradient-to-tr from-pink-100/30 via-transparent to-pink-50/40 pointer-events-none -z-10"></div>
    </div>
  );
};

export default IntroScreen;
