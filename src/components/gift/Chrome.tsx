import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Music2, Pause, Sparkles, Sun, Moon, Volume2, VolumeX } from "lucide-react";
import rakhiImg from "@/assets/rakhi.png";
import { CustomizeModal } from "./CustomizeSection";
import { cn } from "@/lib/utils";
import { useTheme } from "@/lib/theme";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "gift", label: "Gift" },
  { id: "us", label: "Our Story" },
  { id: "journey", label: "Memories" },
  { id: "letter", label: "Letter" },
  { id: "rakhi", label: "Rakhi" },
  { id: "wishes", label: "Wishes" },
];

export function Navigation({ onOpenCustomize }: { onOpenCustomize?: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "backdrop-blur-xl bg-[image:var(--nav-scrolled-bg)] border-b border-gold/20 shadow-sm" : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8">
          <button
            onClick={() => go("home")}
            className="group flex items-center gap-2.5 transition-transform hover:scale-[1.03]"
            aria-label="Happy Rakshabandhan Logo"
          >
            <div className="relative grid size-9 place-items-center rounded-full border border-gold/50 bg-[radial-gradient(circle,#ffffff,var(--midnight))] gold-glow">
              <img
                src={rakhiImg}
                alt="Rakshabandhan Logo"
                className="size-7 object-contain drop-shadow-[0_0_8px_oklch(0.78_0.13_85/0.6)]"
              />
            </div>
            <span className="font-display text-lg tracking-[0.24em] text-gold-gradient sm:text-xl font-medium">
              RAKHI
            </span>
          </button>
          <ul className="hidden items-center gap-7 md:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className="text-[0.65rem] uppercase tracking-[0.22em] text-champagne/70 transition-colors hover:text-gold"
                >
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={toggleTheme}
                className="flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold/20"
                title={theme === "dark" ? "Switch to White Theme" : "Switch to Dark Theme"}
              >
                {theme === "dark" ? <Sun className="size-3 text-gold" /> : <Moon className="size-3 text-gold" />}
                {theme === "dark" ? "White Theme" : "Dark Theme"}
              </button>
            </li>
            {onOpenCustomize && (
              <li>
                <button
                  onClick={onOpenCustomize}
                  className="flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold/20"
                >
                  <Sparkles className="size-3" /> Customize
                </button>
              </li>
            )}
          </ul>
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="rounded-full border border-gold/40 p-2 text-gold md:hidden"
          >
            <Menu className="size-4" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex h-16 items-center justify-end px-5">
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="rounded-full border border-gold/40 p-2 text-gold"
              >
                <X className="size-4" />
              </button>
            </div>
            <ul className="mt-8 space-y-6 px-8">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <button
                    onClick={() => go(l.id)}
                    className="font-display text-4xl text-champagne"
                  >
                    {l.label}
                  </button>
                </motion.li>
              ))}
              <li>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 font-display text-4xl text-gold"
                >
                  {theme === "dark" ? <Sun className="size-6 text-gold" /> : <Moon className="size-6 text-gold" />}
                  {theme === "dark" ? "White Theme" : "Dark Theme"}
                </button>
              </li>
              {onOpenCustomize && (
                <motion.li
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <button
                    onClick={() => {
                      setOpen(false);
                      onOpenCustomize();
                    }}
                    className="flex items-center gap-2 font-display text-4xl text-gold"
                  >
                    <Sparkles className="size-6" /> Customize
                  </button>
                </motion.li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function FloatingControls({
  customizeOpen,
  setCustomizeOpen,
  readyToPlayMusic = false,
}: {
  customizeOpen?: boolean;
  setCustomizeOpen?: (open: boolean) => void;
  readyToPlayMusic?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [localOpen, setLocalOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const isOpen = customizeOpen ?? localOpen;
  const setIsOpen = setCustomizeOpen ?? setLocalOpen;

  // Persistence & Autoplay handling (only triggered AFTER preloader finishes)
  useEffect(() => {
    if (!readyToPlayMusic) return;

    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35; // Soft, comfortable default volume

    const savedPref = localStorage.getItem("rakhi_music_enabled");
    const shouldPlay = savedPref === null ? true : savedPref === "true";

    const startPlaying = () => {
      audio.volume = 0.35;
      audio
        .play()
        .then(() => {
          setPlaying(true);
        })
        .catch(() => {
          // Autoplay blocked by browser policy — attach interaction listener
          setPlaying(false);
          const handleFirstInteraction = () => {
            if (localStorage.getItem("rakhi_music_enabled") !== "false") {
              audio
                .play()
                .then(() => setPlaying(true))
                .catch(() => {});
            }
            window.removeEventListener("click", handleFirstInteraction);
            window.removeEventListener("touchstart", handleFirstInteraction);
          };
          window.addEventListener("click", handleFirstInteraction, { once: true });
          window.addEventListener("touchstart", handleFirstInteraction, { once: true });
        });
    };

    if (shouldPlay) {
      startPlaying();
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, [readyToPlayMusic]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      localStorage.setItem("rakhi_music_enabled", "false");
    } else {
      audio.volume = 0.35;
      audio
        .play()
        .then(() => {
          setPlaying(true);
          localStorage.setItem("rakhi_music_enabled", "true");
        })
        .catch(() => {
          setPlaying(false);
        });
    }
  };

  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {/* Background Audio Player — User's Rakshabandhan Song */}
        <audio
          ref={audioRef}
          loop
          preload="auto"
          src="/music/rakshabandhan-song.mp3"
          onError={(e) => {
            const target = e.currentTarget;
            if (target.src.endsWith("/music/rakshabandhan-song.mp3")) {
              target.src = "/audio/rakshabandhan-song.mp3";
            }
          }}
        />

        {/* Theme Toggle Button (Dark 🌙 / White ☀️ Switch) */}
        <button
          onClick={toggleTheme}
          className="glass-panel flex items-center gap-2 rounded-full border border-gold/40 px-4.5 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-gold gold-glow transition-transform hover:scale-105 active:scale-95 shadow-xl"
          title={theme === "dark" ? "Switch to White Theme" : "Switch to Dark Theme"}
        >
          {theme === "dark" ? <Sun className="size-3.5 text-gold" /> : <Moon className="size-3.5 text-gold" />}
          <span>{theme === "dark" ? "☀️ White Theme" : "🌙 Dark Theme"}</span>
        </button>

        {/* Customize Modal Toggle */}
        <button
          onClick={() => setIsOpen(true)}
          className="glass-panel flex items-center gap-2 rounded-full border border-gold/40 bg-[image:var(--gradient-gold)] px-5 py-3 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-primary-foreground gold-glow transition-transform hover:scale-105 active:scale-95 shadow-xl"
        >
          <Sparkles className="size-3.5" /> Customize
        </button>

        {/* Rakshabandhan Music ON / OFF Control */}
        <button
          onClick={toggleMusic}
          className={cn(
            "glass-panel flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] transition-all duration-300 shadow-xl",
            playing
              ? "border border-gold/50 bg-gold/15 text-gold shadow-gold/10 animate-pulse"
              : "border border-gold/30 text-champagne/80 hover:text-gold shadow-md"
          )}
          title={playing ? "Music ON — Click to pause" : "Music OFF — Click to play"}
        >
          {playing ? (
            <>
              <Volume2 className="size-4 text-gold animate-bounce" />
              <span>♫ Music ON</span>
            </>
          ) : (
            <>
              <VolumeX className="size-4 text-champagne/50" />
              <span>🔇 Music OFF</span>
            </>
          )}
        </button>
      </div>

      <CustomizeModal open={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
