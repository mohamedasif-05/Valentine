
import React, { useState, useRef } from 'react';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleToggle = () => {
    if (!audioRef.current) return;

    if (!isPlaying) {
      // Before playing, reset to start
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(err => console.log("Playback failed:", err));
      setIsPlaying(true);
    } else {
      // If already playing, pause and reset
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[200]">
      {/* Single Audio Element */}
      <audio 
        ref={audioRef}
        src="/love.mp3" // Placeholder romantic-style track
        loop={false}
        onEnded={handleEnded}
        preload="auto"
      />

      <button
        onClick={handleToggle}
        className={`
          relative flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-full font-elegant transition-all duration-700
          ${isPlaying 
            ? 'bg-pink-200/90 text-pink-700 shadow-[0_0_20px_rgba(244,114,182,0.4)] scale-105' 
            : 'bg-pink-100/80 text-pink-500 shadow-[0_5px_15px_rgba(244,114,182,0.2)] hover:scale-110 active:scale-95 animate-heartbeat-slow'
          }
          backdrop-blur-md border border-pink-200/50 group
        `}
      >
        {/* Soft Glowing Aura */}
        <div className={`absolute inset-0 rounded-full bg-pink-300/20 blur-xl transition-opacity duration-700 ${isPlaying ? 'opacity-100 animate-pulse' : 'opacity-0 group-hover:opacity-100'}`}></div>
        
        <span className="text-sm md:text-base relative z-10">
          {isPlaying ? '🎵' : '💗'}
        </span>
        <span className="text-[12px] md:text-sm whitespace-nowrap tracking-wider relative z-10 font-medium">
          {isPlaying ? 'playing' : 'play'}
        </span>
      </button>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes heartbeat-slow {
          0% { transform: scale(1); }
          14% { transform: scale(1.03); }
          28% { transform: scale(1); }
          42% { transform: scale(1.03); }
          70% { transform: scale(1); }
        }
        .animate-heartbeat-slow {
          animation: heartbeat-slow 4s infinite ease-in-out;
        }
      `}} />
    </div>
  );
};

export default MusicPlayer;
