
import React from 'react';
import { motion } from 'motion/react';

interface LyricsInviteScreenProps {
  onAccept: () => void;
}

const LyricsInviteScreen: React.FC<LyricsInviteScreenProps> = ({ onAccept }) => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full px-6 pt-10 pb-32 text-center overflow-hidden bg-gradient-to-br from-pink-50 via-white to-orange-50/50">
      {/* Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-200/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Subtle Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0, 
              y: '110vh', 
              x: `${Math.random() * 100}vw`,
              scale: 0.4 + Math.random() * 0.4
            }}
            animate={{ 
              opacity: [0, 0.4, 0.4, 0],
              y: '-10vh',
              x: `${(Math.random() * 100) + (Math.random() - 0.5) * 10}vw`
            }}
            transition={{
              duration: 25 + Math.random() * 15,
              repeat: Infinity,
              delay: Math.random() * 20,
              ease: "linear"
            }}
            className="absolute text-pink-300/40 text-sm"
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center space-y-12 max-w-2xl"
      >
        <motion.div 
          animate={{
            scale: [1, 1.01, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="space-y-6"
        >
          <p className="font-vintage text-base md:text-xl text-pink-900/60 italic leading-relaxed tracking-wide px-4 drop-shadow-[0_0_8px_rgba(236,72,153,0.15)]">
            "Dharshuu🤌🏼 ashuu ungalukaaga oru lyrics ezhuthiruken 🎼 paathutuu sirikaathingaa… epdi irukku nuhh soluunga 💗🫠 pogalam ahh? 🫳🏼"
          </p>
        </motion.div>
        
        <div className="flex justify-center pt-4">
          <motion.button
            onClick={onAccept}
            initial={{ opacity: 0, y: 10 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              boxShadow: [
                "0 10px 30px -5px rgba(236,72,153,0.4)",
                "0 10px 40px 0px rgba(236,72,153,0.6)",
                "0 10px 30px -5px rgba(236,72,153,0.4)"
              ]
            }}
            transition={{ 
              opacity: { delay: 1.2, duration: 1 },
              y: { delay: 1.2, duration: 1 },
              boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
            whileHover={{ 
              scale: 1.05,
              y: -5,
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-pink-400 to-pink-500 text-white font-bold py-4 px-16 rounded-full shadow-[0_10px_30px_-5px_rgba(236,72,153,0.4)] transform transition-all flex items-center justify-center gap-2 relative z-10"
          >
            umm pogalam🌻🫠
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default LyricsInviteScreen;
