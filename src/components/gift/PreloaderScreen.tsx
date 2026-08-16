import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreloaderScreenProps {
  onComplete?: () => void;
}

export function PreloaderScreen({ onComplete }: PreloaderScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Smooth cinematic progress over ~2.1 seconds
    const duration = 2100;
    const startTime = performance.now();
    let frameId: number;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, (elapsed / duration) * 100);

      // Smooth organic easing
      const eased = 1 - Math.pow(1 - pct / 100, 2);
      const currentProgress = Math.min(100, eased * 100);

      setProgress(currentProgress);

      if (elapsed < duration) {
        frameId = requestAnimationFrame(animate);
      } else {
        setProgress(100);
        setTimeout(() => {
          setLoading(false);
          if (onComplete) onComplete();
        }, 350);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [onComplete]);

  // Subtle floating light dust particles
  const particles = [
    { top: "18%", left: "16%", size: "w-1 h-1", delay: 0, duration: 4 },
    { top: "24%", left: "82%", size: "w-1.5 h-1.5", delay: 0.8, duration: 5 },
    { top: "68%", left: "18%", size: "w-1 h-1", delay: 0.4, duration: 4.5 },
    { top: "72%", left: "78%", size: "w-1.5 h-1.5", delay: 1.4, duration: 5.8 },
    { top: "42%", left: "12%", size: "w-1 h-1", delay: 1.8, duration: 5.2 },
    { top: "48%", left: "86%", size: "w-1.5 h-1.5", delay: 0.6, duration: 4.2 },
    { top: "82%", left: "48%", size: "w-1 h-1", delay: 1.1, duration: 4.8 },
  ];

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="luxury-cinematic-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)", scale: 1.025 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#07020E] select-none text-ivory pointer-events-auto"
        >
          {/* 1. Deep Ambient Radial Atmosphere & Golden Aura */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] sm:size-[750px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.13)_0%,rgba(128,0,32,0.06)_45%,transparent_70%)] blur-[100px] pointer-events-none" />

          {/* Subtle rotating ambient light rays */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[480px] sm:size-[600px] pointer-events-none opacity-20"
          >
            <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,230,128,0.15)_0%,transparent_65%)]" />
          </motion.div>

          {/* 2. Floating Golden Dust Particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-50">
            {particles.map((p, idx) => (
              <motion.div
                key={idx}
                style={{ top: p.top, left: p.left }}
                animate={{
                  y: [-12, 12, -12],
                  x: [-6, 6, -6],
                  opacity: [0.2, 0.75, 0.2],
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: p.delay,
                }}
                className={`absolute ${p.size} rounded-full bg-[#FFE680] shadow-[0_0_8px_#D4AF37]`}
              />
            ))}
          </div>

          {/* Main Content Area */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg w-full space-y-9">
            {/* 3. Central Rakhi Piece Revealed Gradually */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center"
            >
              {/* Soft Light Bloom behind Rakhi */}
              <div className="absolute size-44 sm:size-52 rounded-full bg-[radial-gradient(circle,rgba(255,230,128,0.22)_0%,rgba(212,175,55,0.08)_50%,transparent_75%)] blur-2xl pointer-events-none" />

              {/* Left Fine Golden Thread */}
              <div className="absolute -left-28 sm:-left-36 md:-left-44 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-80 pointer-events-none">
                <div className="w-20 sm:w-28 md:w-36 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-[#FFE680]" />
                <div className="size-1.5 rounded-full bg-[#FFE680] shadow-[0_0_6px_#D4AF37]" />
                <div className="size-2.5 rounded-full bg-[#800020] border border-[#D4AF37]/80" />
              </div>

              {/* Right Fine Golden Thread */}
              <div className="absolute -right-28 sm:-right-36 md:-right-44 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-80 pointer-events-none">
                <div className="size-2.5 rounded-full bg-[#800020] border border-[#D4AF37]/80" />
                <div className="size-1.5 rounded-full bg-[#FFE680] shadow-[0_0_6px_#D4AF37]" />
                <div className="w-20 sm:w-28 md:w-36 h-[1.5px] bg-gradient-to-l from-transparent via-[#D4AF37] to-[#FFE680]" />
              </div>

              {/* Refined Luxury Rakhi Emblem Visual */}
              <div className="relative size-36 sm:size-44 flex items-center justify-center">
                <motion.svg
                  animate={{ rotate: 360 }}
                  transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
                  viewBox="0 0 200 200"
                  className="size-full drop-shadow-[0_0_22px_rgba(212,175,55,0.4)]"
                >
                  <defs>
                    <radialGradient id="luxGoldGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFF7D6" />
                      <stop offset="45%" stopColor="#E6CA65" />
                      <stop offset="80%" stopColor="#B38728" />
                      <stop offset="100%" stopColor="#664D12" />
                    </radialGradient>
                    <radialGradient id="luxRubyGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#A61C3C" />
                      <stop offset="65%" stopColor="#660018" />
                      <stop offset="100%" stopColor="#3B000E" />
                    </radialGradient>
                    <radialGradient id="pearlShine" cx="35%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="40%" stopColor="#FFF5D6" />
                      <stop offset="100%" stopColor="#D4AF37" />
                    </radialGradient>
                  </defs>

                  {/* 16 Refined Outer Filigree Petals */}
                  <g stroke="#8A6B0E" strokeWidth="0.8">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <path
                        key={i}
                        d="M100,12 C105,32 112,46 122,54 C112,62 105,76 100,96 C95,76 88,62 78,54 C88,46 95,32 100,12 Z"
                        fill="url(#luxGoldGrad)"
                        transform={`rotate(${i * 22.5} 100 100)`}
                      />
                    ))}
                  </g>

                  {/* Outer Beaded Pearl Accents */}
                  {Array.from({ length: 12 }).map((_, i) => (
                    <circle
                      key={`bead-${i}`}
                      cx={100 + 64 * Math.cos((i * Math.PI) / 6)}
                      cy={100 + 64 * Math.sin((i * Math.PI) / 6)}
                      r="3"
                      fill="url(#pearlShine)"
                      stroke="#8A6B0E"
                      strokeWidth="0.5"
                    />
                  ))}

                  {/* Gold Outer Ring */}
                  <circle cx="100" cy="100" r="54" fill="url(#luxGoldGrad)" stroke="#4A380A" strokeWidth="1.2" />

                  {/* Deep Ruby Velvet Core */}
                  <circle cx="100" cy="100" r="42" fill="url(#luxRubyGrad)" stroke="#FFE680" strokeWidth="1.5" />

                  {/* Golden Dotted Inner Star Mandala */}
                  <circle
                    cx="100"
                    cy="100"
                    r="28"
                    fill="none"
                    stroke="#FFE680"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />

                  {/* Inner Ruby Gem Setting */}
                  <circle cx="100" cy="100" r="16" fill="url(#luxRubyGrad)" stroke="#FFE680" strokeWidth="1.2" />

                  {/* Center Gleaming Pearl */}
                  <circle cx="100" cy="100" r="7.5" fill="url(#pearlShine)" />
                  <circle cx="98" cy="98" r="2" fill="#FFFFFF" opacity="0.9" />
                </motion.svg>
              </div>
            </motion.div>

            {/* 4. Luxury Typography Section */}
            <div className="space-y-2.5 pt-1">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="font-display text-2xl sm:text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-[#FFF8DC] via-[#E6CA65] to-[#D4AF37] font-normal tracking-wide drop-shadow-[0_2px_12px_rgba(212,175,55,0.2)]"
              >
                A Little Celebration of Our Bond
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                className="font-sans text-[11px] sm:text-xs tracking-[0.24em] uppercase text-champagne/75 font-light"
              >
                Made with love, just for you.
              </motion.p>
            </div>

            {/* 5. Minimal Thin Elegant Horizontal Progress Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="w-48 sm:w-56 h-[1.5px] bg-white/10 rounded-full overflow-hidden relative shadow-[0_0_8px_rgba(0,0,0,0.5)] mt-3"
            >
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-[#B38728] via-[#FFE680] to-[#D4AF37] rounded-full transition-all duration-75 ease-out shadow-[0_0_8px_#FFE680]"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

