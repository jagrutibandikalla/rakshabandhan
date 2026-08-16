import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Plus, X } from "lucide-react";
import { updateStory, useStory, useEditMode } from "@/lib/story";
import {
  EditableText,
  Eyebrow,
  GoldButton,
  GoldDust,
  Ornament,
  Reveal,
  Section,
  SectionHeading,
  SequenceLines,
} from "./ui";

export function UnsaidSection() {
  const story = useStory();
  const { editing } = useEditMode();

  return (
    <Section tone="deep">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <Eyebrow>In her own words</Eyebrow>
          <EditableText
            as="h2"
            value={story.unsaidHeading}
            onChange={(v) => updateStory({ unsaidHeading: v })}
            className="mt-5 text-balance font-display text-4xl text-champagne sm:text-6xl"
          />
          <Ornament className="mt-7" />
        </Reveal>

        <Reveal delay={0.15} className="glass-panel mt-12 rounded-2xl p-8 sm:p-12">
          <EditableText
            multiline
            value={story.unsaidBody}
            onChange={(v) => updateStory({ unsaidBody: v })}
            className="text-pretty text-lg leading-relaxed text-ivory/80 sm:text-xl"
          />

          <div className="mt-10 space-y-4">
            {story.unsaidQuotes.map((q, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="mt-3 size-1.5 shrink-0 rounded-full bg-gold" />
                <EditableText
                  value={q}
                  onChange={(v) => {
                    const next = [...story.unsaidQuotes];
                    next[i] = v;
                    updateStory({ unsaidQuotes: next });
                  }}
                  className="font-hand text-2xl text-gold/90"
                />
                {editing && (
                  <button
                    aria-label="Remove line"
                    onClick={() =>
                      updateStory({ unsaidQuotes: story.unsaidQuotes.filter((_, j) => j !== i) })
                    }
                    className="mt-2 text-ivory/40 hover:text-destructive"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
            ))}
            {editing && (
              <GoldButton
                variant="ghost"
                onClick={() => updateStory({ unsaidQuotes: [...story.unsaidQuotes, "New line"] })}
              >
                <Plus className="mr-2 inline size-3.5" /> Add a line
              </GoldButton>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function LetterSection() {
  const story = useStory();
  const [open, setOpen] = useState(false);

  return (
    <Section id="letter" tone="wine">
      <GoldDust count={14} />
      <SectionHeading eyebrow="Sealed with love" title="A Letter I Should Probably Say More Often." />

      <div className="mt-16 flex justify-center">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="envelope"
              onClick={() => setOpen(true)}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(14px)" }}
              whileHover={{ y: -8, rotate: -1 }}
              className="relative h-56 w-full max-w-md rounded-xl border border-gold/40 bg-[linear-gradient(150deg,var(--burgundy),var(--wine))] lux-shadow"
              aria-label="Open the letter"
            >
              <span className="absolute inset-x-0 top-0 h-1/2 origin-top border-b border-gold/40 bg-[linear-gradient(160deg,oklch(0.34_0.1_14),var(--burgundy))] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
              <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[image:var(--gradient-gold)] font-display text-xl text-primary-foreground gold-glow">
                ✉
              </span>
              <span className="absolute inset-x-0 bottom-6 text-[0.6rem] uppercase tracking-[0.3em] text-champagne/70">
                Tap to open
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, rotateX: -70, y: 40 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-3xl rounded-2xl border border-gold/30 bg-[linear-gradient(180deg,oklch(0.95_0.02_88),oklch(0.9_0.03_86))] p-8 text-[oklch(0.26_0.06_20)] lux-shadow sm:p-14"
            >
              <p className="font-hand text-4xl sm:text-5xl text-[oklch(0.32_0.12_18)]">
                Dear {story.brotherName || "Anna"},
              </p>
              <EditableText
                multiline
                value={story.letterBody.replace(/^Dear\s+(Brother|Bhaiya|Anna|Sister)[,!]?\s*\n*/i, "")}
                onChange={(v) =>
                  updateStory({
                    letterBody: v.replace(/^Dear\s+(Brother|Bhaiya|Anna|Sister)[,!]?\s*\n*/i, ""),
                  })
                }
                className="mt-6 text-pretty font-hand text-2xl leading-relaxed sm:text-3xl"
              />
              <div className="mt-12 text-right">
                <p className="font-hand text-3xl font-bold text-[oklch(0.28_0.12_18)] sm:text-4xl">
                  From Your {story.sisterSignatureName || "Annoying Chelli"}
                </p>
              </div>
              <div className="mt-10 text-center">
                <GoldButton variant="ghost" onClick={() => setOpen(false)}>
                  Fold it back
                </GoldButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}

const LOVE_CARDS = [
  { front: "You always show up.", back: "Even when you pretend it was no big deal." },
  { front: "You make me laugh.", back: "Usually at the worst possible moment." },
  { front: "You protect me in your own way.", back: "Quietly. Stubbornly. Always." },
  { front: "You listen even when you pretend not to.", back: "You remember every word. I've checked." },
  { front: "You make difficult days easier.", back: "Just by being on the other end of the phone." },
  { front: "You believe in me.", back: "More than I believe in myself, most days." },
  { front: "You are ridiculously annoying.", back: "Genuinely, world-class at it." },
  { front: "And somehow…", back: "I still wouldn't trade you for anyone." },
];

export function LoveCardsSection() {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  return (
    <Section tone="deep">
      <SectionHeading eyebrow="Things I love about you" title="A Few Things I May Never Say Enough…" />
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {LOVE_CARDS.map((card, i) => (
          <Reveal key={card.front} delay={i * 0.05}>
            <button
              onClick={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))}
              className="group h-52 w-full [perspective:1200px]"
            >
              <motion.div
                animate={{ rotateY: flipped[i] ? 180 : 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative size-full [transform-style:preserve-3d]"
              >
                <span className="glass-panel absolute inset-0 grid place-items-center rounded-xl p-6 text-center [backface-visibility:hidden]">
                  <span className="font-display text-2xl text-champagne">{card.front}</span>
                </span>
                <span className="absolute inset-0 grid place-items-center rounded-xl border border-gold/40 bg-[linear-gradient(150deg,var(--burgundy),var(--wine))] p-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <span className="font-hand text-2xl text-gold">{card.back}</span>
                </span>
              </motion.div>
            </button>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function PromiseSection() {
  return (
    <Section tone="wine">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Our unspoken promise</Eyebrow>
        <Reveal>
          <h2 className="mt-6 font-display text-4xl text-champagne sm:text-6xl">
            No Matter How Much We Grow…
          </h2>
        </Reveal>
        <SequenceLines
          className="mt-12 space-y-5"
          itemClassName="text-lg text-ivory/70 sm:text-xl"
          lines={[
            "No matter how far life takes us.",
            "No matter how busy we become.",
            "No matter how many silly fights we have.",
            "I hope we always find our way back to each other.",
          ]}
        />
        <Reveal delay={2.4}>
          <p className="mt-14 font-display text-4xl text-gold-gradient sm:text-5xl">
            That's my silent promise to you.
          </p>
        </Reveal>
        <Ornament className="mt-10" />
      </div>
    </Section>
  );
}
