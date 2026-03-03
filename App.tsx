
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import BackgroundEffects from './components/BackgroundEffects';
import QuestionScreen from './components/QuestionScreen';
import TeddyKissScreen from './components/TeddyKissScreen';
import ScrapbookScreen from './components/ScrapbookScreen';
import CelebrationScreen from './components/CelebrationScreen';
import MusicPlayer from './components/MusicPlayer';
import IntroScreen from './components/IntroScreen';
import LyricsScreen from './components/LyricsScreen';
import LyricsInviteScreen from './components/LyricsInviteScreen';
import LetterScreen from './components/LetterScreen';
import { LOADING_MESSAGES } from './constants';

type AppStep = 'INTRO' | 'QUESTION' | 'KISS_REQUEST' | 'SCRAPBOOK' | 'LYRICS_INVITE' | 'LYRICS' | 'LETTER' | 'CELEBRATION';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('INTRO');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(LOADING_MESSAGES[0]);

  // Function to handle transitions with a romantic loader
  const transitionTo = (nextStep: AppStep, customMessage?: string) => {
    const message = customMessage || LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)];
    setLoadingMessage(message);
    setIsLoading(true);
    // Short delay to allow the loading animation to feel meaningful but snappy
    setTimeout(() => {
      setStep(nextStep);
      setIsLoading(false);
    }, 1800);
  };

  const handleBack = () => {
    const steps: AppStep[] = ['INTRO', 'QUESTION', 'KISS_REQUEST', 'SCRAPBOOK', 'LYRICS_INVITE', 'LYRICS', 'LETTER', 'CELEBRATION'];
    const currentIndex = steps.indexOf(step);
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1]);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#fff5f5]">
      {/* Background Hearts */}
      <BackgroundEffects />

      {/* Global Music Player - Visible from the start */}
      <MusicPlayer />

      {/* Back Button */}
      <AnimatePresence>
        {step !== 'INTRO' && step !== 'CELEBRATION' && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            whileHover={{ 
              y: -2, 
              boxShadow: '0 0 25px rgba(244, 114, 182, 0.4)',
              backgroundColor: 'rgba(255, 241, 242, 0.95)' 
            }}
            whileTap={{ scale: 0.97 }}
            onClick={handleBack}
            className="fixed top-[20px] left-[20px] z-[1000] px-4 py-2 md:px-6 md:py-2.5 rounded-full bg-pink-50/90 text-pink-600/90 font-elegant text-[13px] md:text-sm border border-pink-200/40 shadow-[0_4px_15px_rgba(244,114,182,0.15)] backdrop-blur-md transition-all duration-500 flex items-center gap-2 tracking-wide group"
          >
            <span className="text-xs md:text-sm group-hover:animate-heartbeat">💗</span> thirumbi polaamaa?
          </motion.button>
        )}
      </AnimatePresence>

      {/* Loading Overlay */}
      <div 
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fff5f5]/95 backdrop-blur-sm transition-opacity duration-700 pointer-events-none ${
          isLoading ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Floating Hearts for Loader */}
        {isLoading && Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute bottom-[-20px]"
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${15 + Math.random() * 20}px`,
              opacity: 0,
              // @ts-ignore
              '--base-opacity': 0.4 + Math.random() * 0.4,
              '--sway-amount': `${(Math.random() - 0.5) * 100}px`,
              '--rotation': `${(Math.random() - 0.5) * 45}deg`,
              animation: `float-up-and-sway ${3 + Math.random() * 3}s ease-in-out ${Math.random() * 2}s forwards`,
            } as React.CSSProperties}
          >
            {['❤️', '💖', '💕', '🌸'][Math.floor(Math.random() * 4)]}
          </div>
        ))}

        <div className="relative flex flex-col items-center z-10">
          {/* Only show heart if it's a generic loading message */}
          {!LOADING_MESSAGES.includes(loadingMessage) ? null : (
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-pink-200/50 rounded-full blur-2xl animate-pulse scale-150"></div>
              <div className="relative text-7xl animate-bounce">💖</div>
            </div>
          )}
          <p className={`font-romantic text-5xl md:text-6xl text-pink-500 text-center px-6 leading-relaxed ${!LOADING_MESSAGES.includes(loadingMessage) ? 'drop-shadow-[0_0_15px_rgba(236,72,153,0.6)]' : 'animate-pulse'}`}>
            {loadingMessage}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 w-full min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.02, filter: 'blur(10px)' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full min-h-screen flex flex-col ${step === 'SCRAPBOOK' ? 'items-center justify-start' : 'items-center justify-center'}`}
          >
            {step === 'INTRO' && (
              <IntroScreen onComplete={() => setStep('QUESTION')} />
            )}
            {step === 'QUESTION' && (
              <div className="px-4 py-10 w-full flex justify-center items-center min-h-screen">
                <QuestionScreen onAccept={() => transitionTo('KISS_REQUEST')} />
              </div>
            )}
            {step === 'KISS_REQUEST' && (
              <div className="px-4 py-10 w-full flex justify-center items-center min-h-screen">
                <TeddyKissScreen onAccept={() => transitionTo('SCRAPBOOK', "En Dharshuu Kuu Ummahh 😚💗")} />
              </div>
            )}
            {step === 'SCRAPBOOK' && (
              <ScrapbookScreen onComplete={() => setStep('LYRICS_INVITE')} />
            )}
            {step === 'LYRICS_INVITE' && (
              <LyricsInviteScreen onAccept={() => transitionTo('LYRICS', "Turning the page of our diary... 📖✨")} />
            )}
            {step === 'LYRICS' && (
              <LyricsScreen onComplete={() => transitionTo('LETTER', "A letter from my heart... 💌")} />
            )}
            {step === 'LETTER' && (
              <LetterScreen onComplete={() => transitionTo('CELEBRATION')} />
            )}
            {step === 'CELEBRATION' && (
              <div className="px-4 py-10 w-full flex justify-center items-center min-h-screen">
                <CelebrationScreen />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
