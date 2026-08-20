import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import rakhiImg from "@/assets/rakhi.png";

interface PreloaderScreenProps {
  onComplete?: () => void;
}

export function PreloaderScreen({ onComplete }: PreloaderScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Smooth progress 0% -> 100% over ~3.8 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            if (onComplete) onComplete();
          }, 500);
          return 100;
        }
        const increment = Math.floor(Math.random() * 3) + 2;
        return Math.min(prev + increment, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="luxury-preloader-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(6px)", scale: 1.03 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-white font-sans text-foreground selection:bg-gold selection:text-white"
        >
          {/* Ambient Warm Golden Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.15)_0%,rgba(255,248,235,0.6)_50%,transparent_70%)] blur-[100px] pointer-events-none" />

          {/* Floating Golden Particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60">
            <motion.div
              animate={{ y: [-10, -50, -10], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/3 left-1/4 size-1.5 rounded-full bg-gold shadow-[0_0_8px_#D4AF37]"
            />
            <motion.div
              animate={{ y: [0, -40, 0], opacity: [0.2, 0.7, 0.2] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-2/3 right-1/4 size-2 rounded-full bg-amber-400 shadow-[0_0_10px_#D4AF37]"
            />
            <motion.div
              animate={{ y: [-20, -60, -20], opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-1/3 left-1/3 size-1 rounded-full bg-gold shadow-[0_0_6px_#D4AF37]"
            />
          </div>

          {/* Main Central Preloader Container */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg w-full space-y-8">
            
            {/* Rakhi Centerpiece Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative flex items-center justify-center my-4"
            >
              {/* Silk Threads extending outward */}
              <div className="absolute -left-28 sm:-left-36 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-85 pointer-events-none">
                <div className="w-20 sm:w-28 h-0.5 bg-gradient-to-r from-transparent via-gold to-amber-500" />
                <div className="size-2 rounded-full bg-gold shadow-[0_0_6px_#D4AF37]" />
                <div className="size-3 rounded-full bg-[#990026] border border-gold" />
              </div>

              <div className="absolute -right-28 sm:-right-36 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-85 pointer-events-none">
                <div className="size-3 rounded-full bg-[#990026] border border-gold" />
                <div className="size-2 rounded-full bg-gold shadow-[0_0_6px_#D4AF37]" />
                <div className="w-20 sm:w-28 h-0.5 bg-gradient-to-l from-transparent via-gold to-amber-500" />
              </div>

              {/* Rotating Luxury Medallion */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="relative grid size-32 sm:size-36 place-items-center rounded-full border border-gold/50 bg-gradient-to-br from-amber-50 via-white to-amber-100 shadow-[0_4px_24px_rgba(212,175,55,0.25)]"
              >
                <img
                  src={rakhiImg}
                  alt="Rakshabandhan Medallion"
                  className="size-24 sm:size-28 object-contain drop-shadow-[0_4px_12px_rgba(212,175,55,0.5)]"
                />
              </motion.div>
            </motion.div>

            {/* Typography: Title & Subtitle */}
            <div className="space-y-3 pt-1">
              <motion.h1
                initial={{ opacity: 0, y: 14, letterSpacing: "0.18em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.08em" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                className="font-serif text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-800 via-amber-600 to-yellow-700 sm:text-4xl drop-shadow-[0_1px_3px_rgba(212,175,55,0.2)]"
              >
                Happy Rakshabandhan
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
                className="text-xs sm:text-sm uppercase tracking-[0.24em] font-sans font-semibold text-amber-900/90"
              >
                A celebration of the bond that lasts forever
              </motion.p>
            </div>

            {/* STRAIGHT HORIZONTAL PROGRESS LINE (0% -> 100%) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col items-center space-y-3 pt-2"
            >
              {/* Golden Straight Progress Bar Container */}
              <div className="w-64 sm:w-80 h-2 rounded-full bg-amber-100/90 overflow-hidden relative border border-gold/40 shadow-inner">
                <motion.div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-[#B38728] via-[#D4AF37] to-[#8A6B0E] rounded-full transition-all duration-75 ease-out shadow-[0_0_8px_rgba(212,175,55,0.4)]"
                />
              </div>

              {/* Progress Percentage Number */}
              <div className="text-xs font-mono font-bold tracking-widest text-amber-950">
                {progress}%
              </div>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
