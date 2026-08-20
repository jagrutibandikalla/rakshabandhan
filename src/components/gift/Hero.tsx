import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ChevronDown, Gift } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import sweetsImg from "@/assets/sweets.jpg";
import rakhiImg from "@/assets/rakhi.png";
import { GoldButton, GoldDust, Ornament, Reveal, Section, SectionHeading, Eyebrow } from "./ui";
import { useStory } from "@/lib/story";

const RAKHI_LINES = [
  "This thread isn't just a Rakhi.",
  "It's every prayer I've silently made for you.",
  "Every time I wished life would be kind to you.",
  "Every time I wanted you to be happy, safe and successful.",
];

export function Hero() {
  const story = useStory();
  const scrollToGift = () =>
    document.getElementById("gift")?.scrollIntoView({ behavior: "smooth" });

  const heroImageSrc = story.homePhoto || heroImg;

  return (
    <section id="home" className="relative h-[100svh] min-h-[620px] w-full overflow-hidden">
      <motion.img
        src={heroImageSrc}
        alt="Golden rakhi threads resting on wine silk beside lit diyas"
        width={1920}
        height={1088}
        initial={{ scale: 1.16 }}
        animate={{ scale: 1 }}
        transition={{ duration: 14, ease: "easeOut" }}
        className="absolute inset-0 size-full object-cover opacity-95 brightness-[1.03] contrast-[1.05]"
      />
      <div className="absolute inset-0 bg-[image:var(--hero-overlay)] backdrop-blur-[5px] sm:backdrop-blur-[7px]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-[image:var(--hero-bottom-fade)]" />
      <GoldDust count={30} />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <Eyebrow>A digital gift, wrapped in gold</Eyebrow>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 34, filter: "blur(16px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-balance text-[2.6rem] font-medium leading-[1.02] text-champagne sm:text-7xl lg:text-8xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.14)] dark:drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
        >
          Happy Rakshabandhan
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.6em", filter: "blur(12px)" }}
          animate={{ opacity: 1, letterSpacing: "0.34em", filter: "blur(0px)" }}
          transition={{ duration: 1.8, delay: 1.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-[0.68rem] font-semibold uppercase text-gold sm:text-sm drop-shadow-[0_1px_6px_rgba(0,0,0,0.15)]"
        >
          My Dearest {story.brotherName || "Brother"}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 2.7 }}
          className="mt-8 max-w-md text-pretty font-hand text-2xl font-medium text-foreground sm:text-3xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.12)]"
        >
          “Some bonds are not explained. They are simply felt.”
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 3.4 }}
          className="mt-12"
        >
          <GoldButton onClick={scrollToGift}>Open Your Gift</GoldButton>
        </motion.div>
      </div>

      <motion.button
        onClick={scrollToGift}
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 4 }, y: { duration: 2.4, repeat: Infinity } }}
        className="absolute inset-x-0 bottom-7 z-10 mx-auto flex w-fit flex-col items-center gap-2 text-gold/70"
      >
        <span className="text-[0.55rem] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="size-4" />
      </motion.button>
    </section>
  );
}

export function GiftReveal() {
  const story = useStory();
  const [opened, setOpened] = useState(false);
  const sweetsImageSrc = story.sweetsPhoto || sweetsImg;

  return (
    <Section id="gift" tone="deep">
      <GoldDust count={18} />
      <SectionHeading
        eyebrow="For you, only you"
        title={opened ? "Inside The Box" : "Your Gift Is Waiting"}
      />

      <div className="mt-16 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="box"
              exit={{ opacity: 0, scale: 1.35, filter: "blur(20px)" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <motion.button
                onClick={() => setOpened(true)}
                whileHover={{ y: -8, rotateX: 6, rotateY: -6 }}
                transition={{ type: "spring", stiffness: 180, damping: 16 }}
                className="relative size-56 [transform-style:preserve-3d] sm:size-72"
                aria-label="Open the gift box"
              >
                <span className="absolute inset-0 rounded-2xl bg-[linear-gradient(150deg,var(--burgundy),var(--wine))] border border-gold/40 lux-shadow gold-glow" />
                <span className="absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 bg-[image:var(--gradient-gold)] opacity-90" />
                <span className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-[image:var(--gradient-gold)] opacity-90" />
                <span className="absolute -top-6 left-1/2 size-16 -translate-x-1/2 rounded-full border-[6px] border-gold/80 float-slow" />
                <span className="absolute inset-0 grid place-items-center">
                  <Gift className="size-10 text-champagne/90 drop-shadow" />
                </span>
              </motion.button>
              <p className="mt-10 text-[0.6rem] uppercase tracking-[0.3em] text-champagne/60">
                Tap the box
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="contents"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
                <div className="glass-panel relative overflow-hidden rounded-2xl p-2">
                  <img
                    src={sweetsImageSrc}
                    alt="Kaju katli, motichoor laddu, rasgulla and dry fruits on an antique gold plate"
                    loading="lazy"
                    width={1408}
                    height={1008}
                    className="h-full w-full rounded-xl object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[image:var(--sweets-overlay)] p-6">
                    <Eyebrow>Served with love</Eyebrow>
                    <p className="mt-2 font-display text-2xl text-champagne">
                      Kaju Katli · Motichoor Laddu · Rasgulla · Dry Fruits
                    </p>
                  </div>
                </div>

                <div className="text-center lg:text-left">
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="mx-auto grid size-36 place-items-center rounded-full border border-gold/50 bg-[image:var(--sweets-rakhi-bg)] gold-glow lg:mx-0"
                  >
                    <img
                      src={rakhiImg}
                      alt="A realistic traditional gold and maroon rakhi"
                      loading="lazy"
                      width={1024}
                      height={1024}
                      className="size-28 object-contain drop-shadow-[0_0_20px_oklch(0.78_0.13_85/0.5)]"
                    />
                  </motion.div>

                  <div className="mt-10 space-y-5">
                    {RAKHI_LINES.map((line, i) => (
                      <motion.p
                        key={line}
                        initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ delay: 0.6 + i * 0.9, duration: 1 }}
                        className={
                          i === 0
                            ? "font-display text-3xl text-champagne sm:text-4xl"
                            : "text-pretty text-base text-ivory/70 sm:text-lg"
                        }
                      >
                        {line}
                      </motion.p>
                    ))}
                  </div>
                  <Ornament className="mt-10" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {opened && (
        <Reveal delay={0.4} className="mt-14 text-center">
          <GoldButton variant="ghost" onClick={() => setOpened(false)}>
            Wrap it again
          </GoldButton>
        </Reveal>
      )}
    </Section>
  );
}
