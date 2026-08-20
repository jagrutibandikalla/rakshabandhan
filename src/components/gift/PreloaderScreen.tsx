import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import rakhiImg from "@/assets/rakhi.png";

interface PreloaderScreenProps {
  onComplete?: () => void;
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
}

export function PreloaderScreen({ onComplete }: PreloaderScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    // Smooth progress 0% -> 100% over ~3.6 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            if (onComplete) onComplete();
          }, 450);
          return 100;
        }
        const increment = Math.floor(Math.random() * 3) + 2;
        return Math.min(prev + increment, 100);
      });
    }, 75);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Click/Touch interactive sparkle burst
  const handleTouch = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const newSparkle = {
      id: Date.now() + Math.random(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    setSparkles((prev) => [...prev.slice(-8), newSparkle]);
  };

  // SVG Circular Progress Calculations
  const radius = 96;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // Dynamic Loading Stage Message
  const getStageMessage = () => {
    if (progress < 25) return "Weaving golden threads of love...";
    if (progress < 55) return "Unfolding cherished sibling memories...";
    if (progress < 85) return "Preparing your royal gift experience...";
    return "Welcome to our special world ❤️";
  };

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="luxury-preloader-v2"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)", scale: 1.04 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleTouch}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[image:var(--preloader-bg,linear-gradient(135deg,#ffffff_0%,#fdfbf7_50%,#f6f0e6_100%))] font-sans text-foreground selection:bg-gold selection:text-white cursor-pointer select-none"
        >
          {/* 1. Dynamic Ambient Dual Aura Pulsing Glow */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.35, 0.18] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[700px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.22)_0%,rgba(180,40,70,0.12)_45%,transparent_75%)] blur-[130px] pointer-events-none"
          />

          {/* 2. Counter-Rotating Dual Sacred Mandala Watermark Patterns */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.09]">
            {/* Outer Mandala - Rotating Clockwise */}
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              viewBox="0 0 500 500"
              className="size-[850px] text-gold"
            >
              <g stroke="currentColor" strokeWidth="1" fill="none">
                <circle cx="250" cy="250" r="235" strokeDasharray="4 4" />
                <circle cx="250" cy="250" r="195" />
                <circle cx="250" cy="250" r="155" strokeDasharray="6 6" />
                {Array.from({ length: 24 }).map((_, i) => (
                  <line
                    key={i}
                    x1="250"
                    y1="250"
                    x2={250 + 235 * Math.cos((i * Math.PI) / 12)}
                    y2={250 + 235 * Math.sin((i * Math.PI) / 12)}
                  />
                ))}
              </g>
            </motion.svg>

            {/* Inner Filigree Mandala - Rotating Counter-Clockwise */}
            <motion.svg
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              viewBox="0 0 500 500"
              className="absolute size-[550px] text-gold/70"
            >
              <g stroke="currentColor" strokeWidth="1" fill="none">
                <circle cx="250" cy="250" r="130" strokeDasharray="3 3" />
                <circle cx="250" cy="250" r="90" />
                {Array.from({ length: 12 }).map((_, i) => (
                  <circle
                    key={i}
                    cx={250 + 70 * Math.cos((i * Math.PI) / 6)}
                    cy={250 + 70 * Math.sin((i * Math.PI) / 6)}
                    r="25"
                  />
                ))}
              </g>
            </motion.svg>
          </div>

          {/* 3. Rising Gold Dust Particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: "110vh", x: `${10 + (i * 8)}vw`, opacity: 0 }}
                animate={{
                  y: "-10vh",
                  opacity: [0, 0.8, 0],
                  scale: [0.6, 1.2, 0.6],
                }}
                transition={{
                  duration: 6 + (i % 4),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.4,
                }}
                className="absolute size-2 rounded-full bg-gradient-to-t from-gold via-amber-300 to-yellow-100 shadow-[0_0_10px_rgba(212,175,55,0.8)]"
              />
            ))}
          </div>

          {/* Interactive Touch Sparkles */}
          {sparkles.map((sp) => (
            <motion.div
              key={sp.id}
              initial={{ scale: 0, opacity: 1, x: sp.x - 20, y: sp.y - 20 }}
              animate={{ scale: 2.2, opacity: 0, y: sp.y - 60 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute pointer-events-none size-10 rounded-full bg-[radial-gradient(circle,#FFF5C2_0%,#D4AF37_60%,transparent_100%)] shadow-[0_0_20px_#D4AF37]"
            />
          ))}

          {/* 4. Central Luxury Glassmorphic Invitation Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-8 py-10 max-w-md w-[92%] rounded-3xl border border-gold/35 bg-white/40 backdrop-blur-2xl shadow-[0_30px_90px_-20px_rgba(212,175,55,0.22)] dark:bg-black/40 dark:border-gold/25 space-y-7"
          >
            {/* Shimmer sheen overlay */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 animate-[shimmerSweep_4s_infinite]" />
            </div>

            {/* Central Circular Golden Progress Ring & Medallion */}
            <div className="relative flex items-center justify-center">
              {/* Outer Circular Progress SVG Ring */}
              <svg className="size-56 sm:size-60 -rotate-90 transform drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                {/* Track Ring */}
                <circle
                  cx="50%"
                  cy="50%"
                  r={radius}
                  fill="none"
                  stroke="var(--preloader-ring, #EAE5D9)"
                  strokeWidth="2.5"
                />
                {/* Active Gold Progress Stroke */}
                <motion.circle
                  cx="50%"
                  cy="50%"
                  r={radius}
                  fill="none"
                  stroke="url(#preloaderGoldGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transition={{ ease: "easeInOut", duration: 0.15 }}
                />
                <defs>
                  <linearGradient id="preloaderGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF2B2" />
                    <stop offset="40%" stopColor="#D4AF37" />
                    <stop offset="75%" stopColor="#CA8A04" />
                    <stop offset="100%" stopColor="#8A6B0E" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Rakhi Centerpiece Medallion */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="absolute flex items-center justify-center"
              >
                {/* Silk Threads extending left & right */}
                <div className="absolute -left-28 sm:-left-32 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-90 pointer-events-none">
                  <div className="w-20 sm:w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-amber-400" />
                  <div className="size-2.5 rounded-full bg-gold shadow-[0_0_8px_#D4AF37]" />
                  <div className="size-3.5 rounded-full bg-[#990026] border border-gold" />
                </div>

                <div className="absolute -right-28 sm:-right-32 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-90 pointer-events-none">
                  <div className="size-3.5 rounded-full bg-[#990026] border border-gold" />
                  <div className="size-2.5 rounded-full bg-gold shadow-[0_0_8px_#D4AF37]" />
                  <div className="w-20 sm:w-24 h-0.5 bg-gradient-to-l from-transparent via-gold to-amber-400" />
                </div>

                {/* Rotating Luxury Medallion */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                  className="relative grid size-32 sm:size-36 place-items-center rounded-full border border-gold/60 bg-[radial-gradient(circle,#ffffff_0%,#faf4eb_60%,var(--midnight)_100%)] gold-glow"
                >
                  <img
                    src={rakhiImg}
                    alt="Rakshabandhan Medallion"
                    className="size-24 sm:size-28 object-contain drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* 5. Typography: Main Heading & Subtitle */}
            <div className="space-y-2 pt-1">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.4 }}
                className="font-display text-3xl font-bold tracking-wider text-gold-gradient sm:text-4xl"
              >
                Happy Rakshabandhan
              </motion.h1>

              {/* Dynamic Animated Subtitle Phase Message */}
              <div className="h-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={getStageMessage()}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="text-[0.68rem] uppercase tracking-[0.24em] font-sans font-medium text-champagne/85 sm:text-xs"
                  >
                    {getStageMessage()}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* 6. Luxury Jewel Badge Progress Counter */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-[0.68rem] font-mono tracking-[0.2em] uppercase text-gold shadow-inner"
            >
              <span className="inline-block size-1.5 rounded-full bg-gold animate-ping" />
              <span>EXPERIENCE READY • {progress}%</span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
