import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import usImg from "@/assets/us.jpg";
import supportImg from "@/assets/support.jpg";
import hugImg from "@/assets/hug.jpg";
import {
  Eyebrow,
  GoldDust,
  Ornament,
  PhotoUploadCard,
  Reveal,
  Section,
  SectionHeading,
  SequenceLines,
} from "./ui";
import { useStory } from "@/lib/story";
import { cn } from "@/lib/utils";

export function UsSection() {
  const story = useStory();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "10%"]);

  const usImageSrc = story.usPhoto || story.sisterPhoto || usImg;

  return (
    <Section id="us" tone="wine">
      <div ref={ref} className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative overflow-hidden rounded-2xl border border-gold/25 lux-shadow">
          <motion.img
            style={{ y }}
            src={usImageSrc}
            alt="A brother and sister laughing together in festive clothing"
            loading="lazy"
            width={1280}
            height={1600}
            className="h-[420px] w-full object-cover sm:h-[560px]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.16_0.03_20/0.5),transparent_60%)]" />
        </Reveal>

        <div>
          <Eyebrow>Chapter one</Eyebrow>
          <h2 className="mt-4 font-display text-7xl leading-none text-gold-gradient sm:text-8xl">
            US.
          </h2>
          <Ornament className="mt-8 justify-start" />
          <SequenceLines
            className="mt-10 space-y-5"
            itemClassName="text-lg text-ivory/75 sm:text-xl"
            lines={[
              "We fight over the smallest things.",
              "We irritate each other like it's a full-time job.",
              "We know exactly which words will annoy the other person.",
              "But when life gets difficult…",
            ]}
          />
          <Reveal delay={2.4}>
            <p className="mt-10 text-balance font-display text-3xl text-champagne sm:text-4xl">
              You are still one of the first people I look for.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

const CHAOS = [
  "Fighting over the last piece of food",
  "Stealing each other's clothes",
  "The great TV remote war",
  "Arguing over absolutely nothing",
  "Blaming each other instantly",
  "Secretly helping each other anyway",
  "Laughing at stupid, stupid things",
  "Partners in crime, always",
];

export function ChaosSection() {
  const [blame, setBlame] = useState<null | "me" | "you">(null);

  return (
    <Section tone="deep">
      <SectionHeading
        eyebrow="The truth, unedited"
        title={
          <>
            Because Being Siblings Is
            <span className="block text-gold-gradient">Beautifully Chaotic.</span>
          </>
        }
      />

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CHAOS.map((item, i) => (
          <Reveal key={item} delay={i * 0.06}>
            <motion.div
              whileHover={{ y: -8, rotate: i % 2 ? 1.2 : -1.2 }}
              transition={{ type: "spring", stiffness: 250, damping: 18 }}
              className="glass-panel h-full rounded-xl p-6"
            >
              <span className="font-display text-3xl text-gold/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80">{item}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-16 text-center">
        <div className="glass-panel mx-auto max-w-xl rounded-2xl p-10">
          <p className="font-display text-3xl text-champagne">Who started the fight?</p>
          <div className="mt-8 flex justify-center gap-4">
            {(["me", "you"] as const).map((who) => (
              <motion.button
                key={who}
                onClick={() => setBlame(who)}
                whileTap={{ scale: 0.94 }}
                className={cn(
                  "rounded-full border px-9 py-3 text-xs uppercase tracking-[0.24em] transition-colors",
                  blame === who
                    ? "border-gold bg-gold/15 text-gold"
                    : "border-gold/35 text-champagne/80 hover:border-gold",
                )}
              >
                {who}
              </motion.button>
            ))}
          </div>
          {blame && (
            <motion.p
              key={blame}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 font-hand text-2xl text-gold"
            >
              {blame === "me"
                ? "Fine. It was me. But you definitely made it worse."
                : "Obviously you. The records are very clear on this."}
            </motion.p>
          )}
        </div>
      </Reveal>
    </Section>
  );
}

export function HardTimesSection() {
  const story = useStory();
  const supportImageSrc = story.supportPhoto || story.brotherPhoto || supportImg;

  return (
    <Section tone="dark" className="!py-0">
      <div className="relative -mx-5 sm:-mx-8">
        <div className="relative grid gap-0 lg:grid-cols-2">
          <div className="relative min-h-[420px]">
            <img
              src={supportImageSrc}
              alt="A brother sitting beside his sister on the steps at dusk"
              loading="lazy"
              width={1408}
              height={1008}
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.14_0.03_20/0.45),transparent_60%)] pointer-events-none" />
          </div>
          <div className="px-5 py-24 sm:px-12 lg:py-40">
            <Eyebrow>When the noise stops</Eyebrow>
            <h2 className="mt-5 text-balance font-display text-4xl text-champagne sm:text-6xl">
              But when life gets hard…
            </h2>
            <Reveal delay={0.5}>
              <p className="mt-8 font-display text-5xl text-gold-gradient sm:text-6xl">
                You become my strength.
              </p>
            </Reveal>
            <SequenceLines
              className="mt-10 space-y-5"
              itemClassName="text-lg text-ivory/70"
              lines={[
                "You don't always need the perfect words.",
                "Sometimes just knowing you're there is enough.",
                "You are not just my brother.",
              ]}
            />
            <Reveal delay={2}>
              <p className="mt-10 font-display text-6xl text-champagne sm:text-7xl">You are home.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

const STRENGTH = [
  "The one she fights with.",
  "The one she complains about.",
  "The one she secretly worries about.",
  "The one she prays for.",
  "The one she knows she can call when the world feels too heavy.",
];

export function StrengthSection() {
  const story = useStory();
  const strengthImageSrc = story.strengthPhoto || hugImg;

  return (
    <Section tone="deep">
      <GoldDust count={16} />
      <SectionHeading
        eyebrow="Strength & home"
        title="A brother can be the strongest place a sister knows."
      />
      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          {STRENGTH.map((line, i) => (
            <Reveal key={line} delay={i * 0.12}>
              <div className="flex items-start gap-4 border-l border-gold/30 pl-5">
                <p className="text-lg text-ivory/75">{line}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.7}>
            <p className="pt-6 font-display text-3xl text-champagne sm:text-4xl">
              And somehow, through all of it… you become a little piece of home.
            </p>
          </Reveal>
        </div>
        <Reveal className="relative overflow-hidden rounded-2xl border border-gold/25 lux-shadow">
          <img
            src={strengthImageSrc}
            alt="Silhouette of a brother and sister hugging in golden light"
            loading="lazy"
            width={1600}
            height={1008}
            className="h-[380px] w-full object-cover sm:h-[520px]"
          />
          <GoldDust count={14} />
        </Reveal>
      </div>
    </Section>
  );
}

export function ParentsGiftSection() {
  return (
    <Section tone="wine">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>The best gift from our parents</Eyebrow>
        <Reveal>
          <h2 className="mt-6 text-balance font-display text-4xl text-champagne sm:text-6xl">
            Maybe the best gift our parents ever gave me…
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-8 font-display text-7xl text-gold-gradient sm:text-8xl">…was you.</p>
        </Reveal>
        <SequenceLines
          className="mt-14 space-y-6"
          itemClassName="text-pretty text-lg text-ivory/70 sm:text-xl"
          lines={[
            "I didn't know it when we were little.",
            "Back then, you were just the annoying brother who stole my things and irritated me.",
            "But growing up made me realise…",
            "Having you in my life is something I will always be grateful for.",
          ]}
        />
        <Reveal delay={2.4}>
          <p className="mt-12 font-hand text-3xl text-gold sm:text-4xl">
            You are one of the greatest gifts life gave me.
          </p>
        </Reveal>
        <Ornament className="mt-10" />
      </div>
    </Section>
  );
}
