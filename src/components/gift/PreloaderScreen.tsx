import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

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

  // SVG Circular Progress Calculations
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="luxury-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(6px)", scale: 1.03 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[image:var(--preloader-bg)] font-sans text-foreground selection:bg-gold selection:text-white"
        >
          {/* 1. Ambient Warm Gold & Ruby Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[650px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.22)_0%,rgba(128,0,32,0.12)_50%,transparent_70%)] blur-[120px] pointer-events-none" />

          {/* 2. Traditional Mandala Watermark Pattern */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.10]">
            <svg viewBox="0 0 500 500" className="size-[800px] text-gold">
              <g stroke="currentColor" strokeWidth="1" fill="none">
                <circle cx="250" cy="250" r="230" strokeDasharray="4 4" />
                <circle cx="250" cy="250" r="180" />
                <circle cx="250" cy="250" r="130" strokeDasharray="6 6" />
                {Array.from({ length: 16 }).map((_, i) => (
                  <line
                    key={i}
                    x1="250"
                    y1="250"
                    x2={250 + 230 * Math.cos((i * Math.PI) / 8)}
                    y2={250 + 230 * Math.sin((i * Math.PI) / 8)}
                  />
                ))}
              </g>
            </svg>
          </div>

          {/* 3. Floating Golden Dust Particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-75">
            <motion.div
              animate={{ y: [-10, -50, -10], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/3 left-1/4 size-1.5 rounded-full bg-gold shadow-[0_0_8px_#D4AF37]"
            />
            <motion.div
              animate={{ y: [0, -40, 0], opacity: [0.2, 0.7, 0.2] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-2/3 right-1/4 size-2 rounded-full bg-amber-300 shadow-[0_0_10px_#FFE680]"
            />
            <motion.div
              animate={{ y: [-20, -60, -20], opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-1/3 left-1/3 size-1 rounded-full bg-gold shadow-[0_0_6px_#D4AF37]"
            />
          </div>

          {/* Main Central Luxury Invitation Container */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg w-full space-y-9">
            {/* 4. Central Rakhi Visual & Circular Golden Progress Ring */}
            <div className="relative flex items-center justify-center">
              {/* Outer Circular Golden Progress Ring (0% -> 100%) */}
              <svg className="size-56 sm:size-64 -rotate-90 transform drop-shadow-[0_0_15px_rgba(212,175,55,0.25)]">
                {/* Track Ring */}
                <circle
                  cx="50%"
                  cy="50%"
                  r={radius}
                  fill="none"
                  stroke="#EAE5D9"
                  strokeWidth="2"
                />
                {/* Active Gold Progress Stroke */}
                <motion.circle
                  cx="50%"
                  cy="50%"
                  r={radius}
                  fill="none"
                  stroke="url(#progressGoldGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transition={{ ease: "easeInOut", duration: 0.15 }}
                />
                <defs>
                  <linearGradient id="progressGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE680" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#B38728" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Rakhi Centerpiece Graphic (Reveals Softly) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="absolute flex items-center justify-center"
              >
                {/* Threads extending outward */}
                <div className="absolute -left-28 sm:-left-36 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-85 pointer-events-none">
                  <div className="w-20 sm:w-28 h-0.5 bg-gradient-to-r from-transparent via-gold to-amber-400" />
                  <div className="size-2 rounded-full bg-gold shadow-[0_0_6px_#D4AF37]" />
                  <div className="size-3 rounded-full bg-[#990026] border border-gold" />
                </div>

                <div className="absolute -right-28 sm:-right-36 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-85 pointer-events-none">
                  <div className="size-3 rounded-full bg-[#990026] border border-gold" />
                  <div className="size-2 rounded-full bg-gold shadow-[0_0_6px_#D4AF37]" />
                  <div className="w-20 sm:w-28 h-0.5 bg-gradient-to-l from-transparent via-gold to-amber-400" />
                </div>

                {/* Detailed Luxury Rakhi Medallion SVG */}
                <motion.svg
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  viewBox="0 0 200 200"
                  className="size-36 sm:size-40 drop-shadow-[0_0_25px_rgba(212,175,55,0.45)]"
                >
                  <defs>
                    <radialGradient id="luxGold" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFF5C2" />
                      <stop offset="50%" stopColor="#D4AF37" />
                      <stop offset="100%" stopColor="#8A6B0E" />
                    </radialGradient>
                    <radialGradient id="luxRuby" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FF4D79" />
                      <stop offset="60%" stopColor="#800020" />
                      <stop offset="100%" stopColor="#4A0013" />
                    </radialGradient>
                  </defs>

                  {/* 16 Outer Gold Filigree Petals */}
                  <g stroke="#66500B" strokeWidth="1.2">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <path
                        key={i}
                        d="M100,10 C104,35 110,48 120,55 C110,62 104,75 100,100 C96,75 90,62 80,55 C90,48 96,35 100,10 Z"
                        fill="url(#luxGold)"
                        transform={`rotate(${i * 22.5} 100 100)`}
                      />
                    ))}
                  </g>

                  {/* Outer Gold Rope Circle */}
                  <circle cx="100" cy="100" r="54" fill="url(#luxGold)" stroke="#4A3B07" strokeWidth="1.5" />

                  {/* Deep Ruby Medallion */}
                  <circle cx="100" cy="100" r="42" fill="url(#luxRuby)" stroke="#FFE680" strokeWidth="2" />

                  {/* Golden Dotted Inner Ring */}
                  <circle
                    cx="100"
                    cy="100"
                    r="28"
                    fill="none"
                    stroke="url(#luxGold)"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />

                  {/* Center Gem Plate */}
                  <circle cx="100" cy="100" r="16" fill="url(#luxRuby)" stroke="#FFE680" strokeWidth="1.5" />

                  {/* Center Sparkling Gold Pearl */}
                  <circle cx="100" cy="100" r="7" fill="#FFF5C2" />
                  <circle cx="98" cy="98" r="2.5" fill="#FFFFFF" />
                </motion.svg>
              </motion.div>
            </div>

            {/* 5. Luxury Typography: Title & Subtitle */}
            <div className="space-y-3 pt-1">
              <motion.h1
                initial={{ opacity: 0, y: 14, letterSpacing: "0.18em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.08em" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
                className="font-serif text-3xl font-bold text-[image:var(--preloader-text)] sm:text-4xl drop-shadow-[0_2px_14px_rgba(212,175,55,0.4)]"
              >
                Happy Rakshabandhan
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
                className="text-xs sm:text-sm uppercase tracking-[0.24em] font-sans font-semibold text-[image:var(--preloader-subtext)] drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]"
              >
                A celebration of the bond that lasts forever
              </motion.p>
            </div>

            {/* 6. Subtle Progress Percentage Counter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="text-xs font-mono font-bold tracking-widest text-[image:var(--preloader-subtext)] drop-shadow-[0_1px_4px_rgba(212,175,55,0.4)]"
            >
              {progress}%
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
