import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart } from "lucide-react";
import InvitationCard from "./components/InvitationCard";
import MusicPlayer from "./components/MusicPlayer";

export default function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setIsMusicPlaying(true);
  };

  return (
    <div
      id="wedding-invitation-app"
      className="min-h-screen bg-[#fcfcfa] transition-colors duration-1000 selection:bg-[#345c47]/10 selection:text-[#345c47] relative overflow-hidden"
    >
      {/* Ambient background music player */}
      <MusicPlayer isPlaying={isMusicPlaying} setIsPlaying={setIsMusicPlaying} />

      <AnimatePresence>
        {!isOpened && (
          <motion.div
            key="envelope-cover"
            initial={{ opacity: 1 }}
            exit={{ 
              y: "-100vh", 
              opacity: 0,
              transition: { duration: 1.2, ease: [0.77, 0, 0.175, 1] } 
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#f7f6f2] p-4"
          >
            {/* Elegant fine border framing the envelope */}
            <div className="absolute inset-4 sm:inset-6 border border-[#c5a880]/30 rounded-[24px] pointer-events-none" />
            <div className="absolute inset-5 sm:inset-8 border border-[#c5a880]/15 rounded-[20px] pointer-events-none" />

            <div className="text-center max-w-md mx-auto px-6 z-10">
              {/* Wedding Header */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="font-display text-xs sm:text-[13px] tracking-[0.25em] text-[#1d3527]/70 font-semibold uppercase mb-4"
              >
                ����������� �� �������
              </motion.p>

              {/* Names Cursive */}
              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="font-serif italic font-light text-5xl sm:text-6xl text-[#345c47] my-6 leading-tight"
              >
                ������� <br />
                <span className="font-serif italic font-normal mx-2 text-3xl">&amp;</span> <br />
                �������
              </motion.h1>

              {/* Decorative line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "80px" }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="h-[1px] bg-[#c5a880]/50 mx-auto my-6"
              />

              {/* Wax Seal / Circular Gold Button */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.6, type: "spring" }}
                className="my-8"
              >
                <button
                  id="btn-open-invitation"
                  onClick={handleOpenInvitation}
                  className="group relative inline-flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#345c47] text-white hover:bg-[#254534] transition-all duration-500 shadow-xl cursor-pointer hover:scale-105 active:scale-95"
                >
                  {/* Outer pulsating rings */}
                  <span className="absolute inset-0 rounded-full bg-[#345c47]/20 animate-ping" />
                  
                  {/* Seal inner border */}
                  <div className="absolute inset-2 border-2 border-dashed border-white/20 rounded-full" />
                  
                  <div className="flex flex-col items-center gap-1.5 z-10">
                    <Heart className="w-5 h-5 text-[#c5a880] fill-[#c5a880] group-hover:scale-110 transition-transform duration-300" />
                    <span className="font-sans text-[11px] sm:text-xs tracking-[0.15em] font-medium uppercase text-white/90">
                      �������
                    </span>
                  </div>
                </button>
              </motion.div>

              {/* Thoughtful note about music */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="font-sans text-[10px] sm:text-xs text-[#5a7065] tracking-wide max-w-xs mx-auto"
              >
                ����������, �������� ���� �� ����� ���������� ��� ������������ ������������� ?
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full">
        <InvitationCard theme="minimalist" />
      </div>
    </div>
  );
}


