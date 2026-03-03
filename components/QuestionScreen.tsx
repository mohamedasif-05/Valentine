
import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { NO_MESSAGES } from '../constants';
import { soundService } from '../services/soundService';

interface QuestionScreenProps {
  onAccept: () => void;
}

const QuestionScreen: React.FC<QuestionScreenProps> = ({ onAccept }) => {
  const [noCount, setNoCount] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [isRed, setIsRed] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);

  const handleNoClick = () => {
    if (isProcessing) return;
    
    soundService.playNoSound();
    setIsProcessing(true);
    setIsShaking(true);
    setIsRed(true);
    setNoCount((prev) => prev + 1);
    
    setTimeout(() => {
      setIsShaking(false);
      setIsRed(false);
      setIsProcessing(false);
    }, 400);
  };

  const handleYesClick = () => {
    if (isProcessing) return;
    
    soundService.playYesSound();
    setIsProcessing(true);
    setShowHearts(true);

    // Heart confetti burst
    const end = Date.now() + 1 * 1000;
    const colors = ['#ec4899', '#f472b6', '#fb7185'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
        shapes: ['circle']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
        shapes: ['circle']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    // Big center burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: colors
    });

    setTimeout(() => {
      onAccept();
    }, 1500);
  };

  // Determine the main heading based on interaction
  const headingText = noCount === 0 ? "Will you be my Valentine?" : "Are you sure? 🥺";
  
  // Determine the No button label
  let noButtonLabel = "No 🙈";
  if (noCount === 1) {
    noButtonLabel = "Really No 🥺";
  } else if (noCount > 1) {
    noButtonLabel = NO_MESSAGES[(noCount - 1) % NO_MESSAGES.length];
  }

  const yesScale = Math.min(1 + noCount * 0.25, 2.5);

  return (
    <div className="flex flex-col items-center text-center space-y-8 animate-in fade-in zoom-in duration-700">
      {/* Animated Teddy & Heart Placeholder */}
      <div className="relative mb-6 flex items-center justify-center">
        <div className="absolute w-40 h-40 bg-pink-200/50 rounded-full blur-3xl animate-pulse"></div>
        <div className="relative text-8xl md:text-9xl animate-bounce" style={{ animationDuration: '2s' }}>
          🧸
          <div className="absolute -top-2 -right-2 text-4xl animate-pulse">💝</div>
        </div>
      </div>

      <div className="space-y-4">
        <h1 className="font-romantic text-5xl md:text-7xl text-pink-500 leading-tight select-none drop-shadow-sm transition-all duration-500">
          {headingText}
        </h1>
        <p className="text-pink-400 font-playful italic text-xl tracking-wide">
          "I want to gently place tiny kisses upon your cheeks"
        </p>
      </div>

      <div className="flex flex-col items-center justify-center gap-8 pt-6 relative">
        {/* Click Feedback Hearts */}
        {showHearts && (
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-2 pointer-events-none">
            {['❤️', '💖', '✨'].map((h, i) => (
              <span key={i} className="animate-bounce text-2xl" style={{ animationDelay: `${i * 0.1}s` }}>{h}</span>
            ))}
          </div>
        )}

        <button
          onClick={handleYesClick}
          className="bg-gradient-to-r from-pink-400 to-pink-500 text-white font-bold py-4 px-16 rounded-full shadow-[0_10px_30px_-5px_rgba(236,72,153,0.4)] transform transition-all duration-500 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 relative z-10"
          style={{
            transform: `scale(${yesScale})`,
          }}
        >
          Yes 💖
        </button>

        <button
          onClick={handleNoClick}
          disabled={isProcessing}
          className={`border font-medium py-2 px-6 rounded-full text-sm transition-all duration-300 active:scale-90 ${
            isRed 
              ? 'bg-red-50 border-red-200 text-red-400' 
              : 'bg-white/80 border-pink-100 text-pink-300 hover:text-pink-400 hover:bg-white'
          } ${isShaking ? 'animate-shake' : ''} ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {noButtonLabel}
        </button>
      </div>

      {noCount > 0 && (
        <p className="text-pink-300/80 font-elegant italic animate-pulse text-lg pt-2 max-w-xs">
          Wait... my heart is sinking! 🥺
        </p>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          50% { transform: translateX(5px); }
          75% { transform: translateX(-5px); }
        }
        .animate-shake {
          animation: shake 0.3s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}} />
    </div>
  );
};

export default QuestionScreen;
