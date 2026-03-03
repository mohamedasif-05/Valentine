
import React from 'react';
import { motion } from 'motion/react';

interface LetterScreenProps {
  onComplete: () => void;
}

const LetterScreen: React.FC<LetterScreenProps> = ({ onComplete }) => {
  const text = `dharshuuu 🫠en dharshuuu maa💕one year aaaiiduchuu laa nambaa start pannii umm 🤌🏼 total ahh oruu change dharshuuu full ahh.....thanksss for everything yellaathukuu yellaathukumeeeeh ...yavlo happiee dii naanuhh unkoodaa 🤌🏼 expect pannaa unkoodaa irrupaanuhh ana unexpected ahh silaa memories keadchii irrukuu dharshuuu 🎀🧿nee naan🫳🏼azhagaa irrukoo dharshuuu ennaku ana nambaa future laa next uh yana pannrathuunuu therilaa dii unmaiyaa avloo prachana irruku dharshuu nambaa ona searanuunaaah ana athuu yethuvuu theriiyaa mattuthuu dii unkooda irrunthaa ..."eeeeeewwwwwww 😁" nuhh siiriipaa 🤌🏼buussuu buusuu nuhh renduu kannoo😚noiii noiiii nuhh oruu peachuu 🤌🏼ashuu ashuu ashuu nuhh koopduuvaa🥹en thangoooo dii nee🌻en dharshuuu dii nee🎀en dharshuuu daaa 🫳🏼un ashuu yavloo happieee theriiuhmaahh diii🫠yellaaameeeh nalla irruku dharshuu . ennakuu ethuu vennuhh dharshuuu epo irrukaa maarii nee sonnaahh laa annikii neariyaa aasaa irruku unkoodaa nuhh ennakuu apdii neariyaa irrukuu .una kattiipudiiichii anthaa renduu kannthulaa eaachii pannanuhh irrukuu 😚ashuu epdii pattaa aaleey elaa diii maathiitaa daa evaa 🫵🏼setta pannuvaa thaa neengaa thaa paathuukaaanuhhh 🤌🏼en dharshuuu yepdii feel pannraa ashuu set aaguraanaah umm 🤌🏼yethaah kastaa paduthuuraanaaah ungalaa ..ungaalaa nalla paathukuraanaah ashuuu ..ashuu kitaa yethaa pudiikaathaathuu irrukaa yethuvuu vachiikaa vennaah anything feel hard just say to me athanaalaa sanda vanthaaluu paravalla umm 🤌🏼...okieeeh okieeehh okieeeehhh engaa vaanga anthaa kannathaa kaatuungaa pudiichiikiiraah 🫴🏼en dharshuuu maaa😚 neariyaaa peasiii irrukaaa en dharshuuu kuu onuu puriiyaathuu 😂🤌🏼 yethuvuu irrunthaaluu nambaa renduu pearuuthaa, nammakkuu laa ethukuu naduuvulaa yaaruu varaa koodaathuu dharshuuu 🫂enkoodaaveeeh irru dharshuu 🫠ashuu vittuutuuu poiidaathiingaaaaaa ummmmm 🫳🏼`;

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center py-24 px-6 md:px-12 overflow-y-auto scrollbar-hide">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="max-w-3xl w-full bg-white/30 backdrop-blur-sm p-8 md:p-12 rounded-[2rem] border border-pink-100/40 shadow-[0_20px_50px_rgba(236,72,153,0.1)] relative"
      >
        {/* Decorative elements */}
        <div className="absolute -top-6 -left-6 text-4xl animate-bounce" style={{ animationDelay: '0.2s' }}>✨</div>
        <div className="absolute -bottom-6 -right-6 text-4xl animate-pulse">💖</div>
        
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="text-center"
          >
            <h2 className="font-romantic text-5xl md:text-6xl text-pink-500 mb-4">
              En Dharshuu Maa... 🫠
            </h2>
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-pink-300 to-transparent mx-auto"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 2 }}
            className="font-vintage text-lg md:text-xl text-pink-900/80 leading-relaxed text-center italic tracking-wide"
          >
            {text}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 1 }}
            className="flex justify-center pt-8"
          >
            <motion.button
              onClick={onComplete}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(236,72,153,0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-pink-400 to-pink-500 text-white font-bold py-4 px-12 rounded-full shadow-lg transform transition-all duration-500 flex items-center gap-2"
            >
              byee🫳🏼🌻
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default LetterScreen;
