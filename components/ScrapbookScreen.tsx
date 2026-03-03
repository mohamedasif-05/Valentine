
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

interface ScrapbookScreenProps {
  onComplete: () => void;
}

const MEMORY_URLS = [
  "https://i.imgur.com/qdrzvK2.jpeg",
  "https://i.imgur.com/KDOFBJu.jpeg",
  "https://i.imgur.com/Sufje0s.jpeg",
  "https://i.imgur.com/X54kkKv.jpeg",
  "https://i.imgur.com/Z61BOqi.jpeg",
  "https://i.imgur.com/pknR6N0.jpeg",
  "https://i.imgur.com/SUwWybk.jpeg",
  "https://i.imgur.com/WDy0HlM.jpeg",
  "https://i.imgur.com/THoS3En.jpeg",
  "https://i.imgur.com/tEkbXdQ.jpeg",
  "https://i.imgur.com/ed6WEsB.jpeg",
  "https://i.imgur.com/iv01DJS.jpeg",
  "https://i.imgur.com/OIUJuA9.jpeg",
  "https://i.imgur.com/0zgB2uh.jpeg",
  "https://i.imgur.com/t2KpKpp.jpeg",
  "https://i.imgur.com/KxRfn4x.jpeg"
];

const LOVE_NOTES = [
  "en dharshuu kutty 🎀",
  "en buusuu kutty 😚",
  "en kuusuu kutty 🧿",
  "en thangaaa kuttyy 🤌🏼",
  "en dharshuuu maa 🌻",
  "tiny kisses upon your cheeks 💋"
];

const MEMORY_CAPTIONS = [
  "en dharshu yepdii sirikiraah paaruhh🤌🏼",
  "en melaa saaanjiitu irrukaa dharshuu🫠",
  "ena pakkuringaa💗umm🤌🏼",
  "saapdaa pogalam aahh🙄",
  "azhagaa irrukooh maa🤌🏼🫠",
  "en dharshuu🫂",
  "kannoo busubusu nuhh irrukuu daa😚",
  "woow laa🫳🏼💗",
  "romba pudicha photo🌻",
  "en dharshuu maa🫠🫂",
  "ummaah thara da ennakuu🤌🏼🙈",
  "en azhagu dharshu nee😩",
  "Out of all the pictures, this one is the prettiest💗💋",
  "azhaguu azhaguu dii nee🤌🏼😚",
  "ummmmm👀nuhh pakkuraa 😁",
  "us🌻"
];

const ScrapbookScreen: React.FC<ScrapbookScreenProps> = ({ onComplete }) => {
  const [isLocked, setIsLocked] = useState(true);
  const [password, setPassword] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [heartbeatId, setHeartbeatId] = useState<number | null>(null);
  const [mouseHearts, setMouseHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [confetti, setConfetti] = useState<{ id: number; x: number; y: number; emoji: string }[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 5000], [0, -200]);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Helper to get Imgur thumbnail URL
  const getThumbnail = (url: string) => {
    if (url.includes('imgur.com')) {
      return url.replace(/\.(jpeg|jpg|png)$/, 'l.$1'); // 'l' for large thumbnail (640px)
    }
    return url;
  };

  // Mouse trail effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.85) {
        const id = Date.now() + Math.random();
        setMouseHearts(prev => [...prev, { id, x: e.clientX, y: e.clientY }].slice(-15));
        setTimeout(() => {
          setMouseHearts(prev => prev.filter(h => h.id !== id));
        }, 1000);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase().trim() === 'en dharshu') {
      const pieces = Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * window.innerWidth,
        y: (Math.random() - 0.5) * window.innerHeight,
        emoji: ['❤️', '💖', '✨', '🌸', '💕'][Math.floor(Math.random() * 5)]
      }));
      setConfetti(pieces);
      setTimeout(() => setConfetti([]), 3000);
      
      setIsLocked(false);
      setTimeout(() => setShowGallery(true), 800);
    } else {
      setIsShaking(true);
      const pieces = Array.from({ length: 15 }).map((_, i) => ({
        id: Date.now() + i,
        x: (Math.random() - 0.5) * 300,
        y: (Math.random() - 0.5) * 300,
        emoji: '💔'
      }));
      setConfetti(pieces);
      setTimeout(() => setConfetti([]), 1000);
      setTimeout(() => setIsShaking(false), 500);
      setPassword('');
    }
  };

  const handleImageClick = (url: string, index: number) => {
    setHeartbeatId(index);
    setTimeout(() => {
      setSelectedImage(url);
      setHeartbeatId(null);
    }, 600);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#fff5f7] via-[#fff9f0] to-[#fff5f7] text-gray-800 selection:bg-pink-200 overflow-x-hidden relative">
      
      {/* Grain Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* Floating Subtle Particles & Love Notes with Parallax */}
      <motion.div 
        style={{ y: parallaxY }}
        className="fixed inset-0 pointer-events-none z-[2] overflow-hidden"
      >
        {/* Tiny Floating Hearts */}
        {Array.from({ length: isMobile ? 15 : 30 }).map((_, i) => (
          <motion.div
            key={`heart-${i}`}
            initial={{ 
              x: Math.random() * 100 + "vw", 
              y: "110vh",
              opacity: 0.1 + Math.random() * 0.2,
              scale: 0.3 + Math.random() * 0.4
            }}
            animate={{ 
              y: "-10vh",
              x: `calc(${Math.random() * 100}vw + ${(Math.random() - 0.5) * 150}px)`
            }}
            transition={{ 
              duration: 30 + Math.random() * 25, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 20
            }}
            className="absolute text-pink-300 will-change-transform"
          >
            ❤️
          </motion.div>
        ))}

        {/* Floating Love Notes */}
        {LOVE_NOTES.map((note, i) => (
          <motion.div
            key={`note-${i}`}
            initial={{ 
              x: (i * 20) + Math.random() * 10 + "vw", 
              y: "110vh",
              opacity: 0,
              scale: 0.8
            }}
            animate={{ 
              y: "-10vh",
              opacity: [0, 0.6, 0.6, 0],
              x: `calc(${(i * 20) + 10}vw + ${(Math.random() - 0.5) * 200}px)`
            }}
            transition={{ 
              duration: 40 + Math.random() * 20, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 5
            }}
            className="absolute font-playful text-pink-400/70 text-sm md:text-base whitespace-nowrap drop-shadow-[0_0_8px_rgba(236,72,153,0.3)] will-change-transform"
          >
            {note}
          </motion.div>
        ))}
      </motion.div>

      {/* Mouse Trail */}
      {mouseHearts.map(heart => (
        <motion.div
          key={heart.id}
          initial={{ opacity: 1, scale: 0.5, y: 0 }}
          animate={{ opacity: 0, scale: 1.5, y: -50 }}
          className="fixed pointer-events-none z-[9999] text-pink-400 text-xl"
          style={{ left: heart.x, top: heart.y }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Confetti/Explosion Burst */}
      <div className="fixed inset-0 pointer-events-none z-[999] flex items-center justify-center">
        {confetti.map(p => (
          <motion.div
            key={p.id}
            initial={{ scale: 0, x: 0, y: 0 }}
            animate={{ 
              scale: [0, 1.5, 0],
              x: p.x,
              y: p.y,
              rotate: Math.random() * 360
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute text-3xl"
          >
            {p.emoji}
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {isLocked ? (
          <motion.div 
            key="lock"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-6"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <h1 
                className="font-romantic text-6xl md:text-8xl text-pink-500 mb-12 drop-shadow-[0_0_25px_rgba(236,72,153,0.3)]"
              >
                Unlock Our Memories 💕
              </h1>
            </motion.div>

            <motion.form 
              onSubmit={handleUnlock}
              animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
              className="w-full max-w-md space-y-6"
            >
              <div className="relative group">
                <input
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter secret keyword to reveal..."
                  className="w-full bg-white/60 border-2 border-pink-200 rounded-2xl px-8 py-5 text-xl text-center focus:outline-none focus:border-pink-400 transition-all backdrop-blur-md placeholder:text-pink-300/50 text-pink-600"
                />
                <div className="absolute inset-0 -z-10 bg-pink-200/20 blur-xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-12 rounded-full text-lg tracking-widest uppercase shadow-lg transition-all"
              >
                Unlock 🔓
              </motion.button>
            </motion.form>
          </motion.div>
        ) : !showGallery ? (
          <motion.div 
            key="unlock-success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 h-screen flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-pink-400 text-9xl"
            >
              💖
            </motion.div>
          </motion.div>
        ) : (
          <motion.div 
            key="gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 py-24 px-6 max-w-7xl mx-auto"
          >
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-center mb-24 relative"
            >
              <div className="relative inline-block">
                {/* Magical Floating Sunflower Petals */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ 
                      opacity: 0, 
                      scale: 0,
                      x: 0, 
                      y: 0,
                      filter: "blur(8px)"
                    }}
                    animate={{ 
                      opacity: [0, 0.7, 0],
                      scale: [0.4, 1, 0.6],
                      x: [(Math.random() - 0.5) * 120, (Math.random() - 0.5) * 250],
                      y: [(Math.random() - 0.5) * 120, (Math.random() - 0.5) * 250],
                      rotate: [0, 180, 360],
                      filter: ["blur(6px)", "blur(0px)", "blur(8px)"]
                    }}
                    transition={{ 
                      duration: 5 + Math.random() * 5,
                      repeat: Infinity,
                      delay: i * 1.2,
                      ease: "easeInOut"
                    }}
                    className="absolute top-1/2 left-1/2 w-4 h-2 bg-yellow-400/60 rounded-full pointer-events-none z-0"
                  />
                ))}

                <h2 className="font-playful text-5xl md:text-6xl text-pink-500 relative z-10 drop-shadow-[0_0_20px_rgba(251,191,36,0.5)] select-none">
                  us 🌻🎀
                </h2>
              </div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 2 }}
                className="h-[1px] w-32 bg-gradient-to-r from-transparent via-pink-200 to-transparent mx-auto mt-6"
              ></motion.div>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 1.5, duration: 2 }}
                className="font-modern text-pink-400 uppercase tracking-[0.5em] mt-4 text-[10px]"
              >
                our beautiful story
              </motion.p>
            </motion.div>

            {/* Scattered Scrapbook Layout */}
            <div className="relative flex flex-wrap justify-center items-start gap-8 md:gap-12 lg:gap-16 pb-20">
              {MEMORY_URLS.map((url, index) => {
                // Deterministic "randomness" based on index
                const rotation = (index % 2 === 0 ? 1 : -1) * (1 + (index % 3)); // -3 to 3 approx
                const translateY = (index % 4) * 10 - 20; // -20 to 10
                const zIndex = 10 + (index % 10);
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50, rotate: rotation * 2 }}
                    whileInView={{ opacity: 1, y: translateY, rotate: rotation }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: (index % 8) * 0.1 }}
                    whileHover={{ 
                      scale: 1.05, 
                      rotate: 0, 
                      zIndex: 100,
                      filter: "brightness(1.1)",
                      transition: { duration: 0.4, ease: "easeOut" }
                    }}
                    className={`relative p-3 bg-white shadow-[0_10px_30px_rgba(236,72,153,0.1)] hover:shadow-[0_20px_50px_rgba(236,72,153,0.25)] rounded-sm transition-shadow duration-400 group cursor-pointer will-change-transform ${heartbeatId === index ? 'animate-heartbeat' : ''}`}
                    style={{ zIndex }}
                    onClick={() => handleImageClick(url, index)}
                  >
                    {/* Glow behind image */}
                    <div className="absolute inset-0 bg-pink-200/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 -z-10"></div>
                    
                    <div className="relative overflow-hidden aspect-[4/5] w-48 md:w-56 lg:w-64">
                      <img 
                        src={getThumbnail(url)} 
                        alt={`Memory ${index + 1}`} 
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                    
                    {/* Polaroid bottom space */}
                    <div className="pt-4 pb-2 text-center">
                      <p className="font-display text-lg text-pink-400/80 leading-relaxed max-w-[200px] mx-auto">
                        {MEMORY_CAPTIONS[index]}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="mt-40 mb-32 flex flex-col items-center space-y-12"
            >
              <p className="font-vintage text-2xl md:text-3xl text-pink-900/70 italic tracking-wide text-center px-6">
                "I want to gently place tiny kisses upon your cheeks"
              </p>
              <motion.button
                onClick={onComplete}
                whileHover={{ scale: 1.05, boxShadow: "0 20px 50px rgba(236,72,153,0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="relative bg-pink-500 text-white font-bold py-7 px-24 rounded-full text-2xl tracking-[0.3em] uppercase shadow-xl transition-all overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                My Forever? 🥰
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-white/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, rotate: -2 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0, rotate: 2 }}
              className="relative max-w-6xl w-full max-h-[85vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                alt="Enlarged Memory" 
                className="max-w-full max-h-[85vh] object-contain rounded-sm shadow-[0_20px_80px_rgba(236,72,153,0.3)] border-8 border-white will-change-transform"
              />
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute -top-16 right-0 text-pink-400 text-5xl hover:text-pink-600 transition-all hover:scale-110"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ScrapbookScreen;
