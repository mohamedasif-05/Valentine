
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LyricsScreenProps {
  onComplete: () => void;
}

const LYRICS = [
  {
    stanza: [
      "Un sirippu slow-mo reel madhiri",
      "Time stop aagum, naan freeze aagiren",
      "Nee pakkathula irundha podhum",
      "Problem ellam “seen” panni pogum"
    ],
    delay: 0.5
  },
  {
    stanza: [
      "Un eye contact — direct hit-u",
      "Once paathaa, mind full loop-u",
      "Logic ellam logout aagum",
      "Heart mattum un account-la login aagum"
    ],
    delay: 4
  },
  {
    stanza: [
      "Un vizhi — perfect trap-u",
      "Once vizhundhaa, escape illa route-u",
      "Mind ellam hang aagum",
      "Heart mattum un name-la beat aagum"
    ],
    delay: 8
  }
];

const GLOW_WORDS = ["slow-mo", "freeze", "direct hit-u", "loop-u", "perfect trap-u", "beat aagum"];

const LyricsScreen: React.FC<LyricsScreenProps> = ({ onComplete }) => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), 14000);
    return () => clearTimeout(timer);
  }, []);

  const renderLine = (line: string, stanzaIdx: number, lineIdx: number) => {
    const parts = line.split(/(\s+)/);
    return (
      <p key={lineIdx} className="leading-relaxed">
        {parts.map((part, i) => {
          const isGlow = GLOW_WORDS.some(word => part.toLowerCase().includes(word.toLowerCase()));
          return (
            <motion.span
              key={i}
              animate={isGlow ? {
                textShadow: [
                  "0 0 0px rgba(251, 191, 36, 0)",
                  "0 0 15px rgba(251, 191, 36, 0.6)",
                  "0 0 0px rgba(251, 191, 36, 0)"
                ],
                color: ["#831843", "#fbbf24", "#831843"]
              } : {}}
              transition={isGlow ? {
                duration: 3,
                repeat: Infinity,
                repeatDelay: Math.random() * 5 + 2,
                ease: "easeInOut"
              } : {}}
            >
              {part}
            </motion.span>
          );
        })}
      </p>
    );
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center pt-20 pb-32 px-6 overflow-hidden">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="text-center mb-16 relative"
      >
        <h1 className="font-vintage text-4xl md:text-5xl text-pink-500 drop-shadow-[0_0_15px_rgba(251,191,36,0.4)]">
          Un Vizhi Sign 🎀
        </h1>
        <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-pink-300 to-transparent mx-auto mt-4"></div>
      </motion.div>

      {/* Lyrics Container with Heartbeat Pulse */}
      <motion.div 
        animate={{
          scale: [1, 1.01, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="max-w-2xl w-full space-y-12 text-center"
      >
        {LYRICS.map((section, sIdx) => (
          <motion.div
            key={sIdx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: section.delay, ease: "easeOut" }}
            className="space-y-2 font-vintage text-xl md:text-2xl text-pink-900/80 italic tracking-wide"
          >
            {section.stanza.map((line, lIdx) => renderLine(line, sIdx, lIdx))}
          </motion.div>
        ))}
      </motion.div>

      {/* Continue Button */}
      <AnimatePresence>
        {showButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-12"
          >
            <motion.button
              onClick={onComplete}
              className="bg-gradient-to-r from-pink-400 to-pink-500 text-white font-bold py-4 px-16 rounded-full shadow-[0_10px_30px_-5px_rgba(236,72,153,0.4)] transform transition-all duration-500 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 relative z-10"
            >
              engaa click pannungaa kuusuu🙋🏼‍♂️
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LyricsScreen;
