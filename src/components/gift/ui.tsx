import { motion, useInView, type Variants } from "motion/react";
import { useMemo, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { fileToDataUrl, uploadMedia, updateStory, useEditMode, useHydrated, useStory } from "@/lib/story";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-12% 0px -12% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, filter: "blur(10px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 1.05, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const lineVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay: i * 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function SequenceLines({
  lines,
  className,
  itemClassName,
  gap = 0.5,
}: {
  lines: string[];
  className?: string;
  itemClassName?: string;
  gap?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <div ref={ref} className={className}>
      {lines.map((line, i) => (
        <motion.p
          key={line + i}
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.9, delay: i * gap, ease: [0.16, 1, 0.3, 1] }}
          className={itemClassName}
        >
          {line}
        </motion.p>
      ))}
    </div>
  );
}

export function GoldDust({ count = 26, className }: { count?: number; className?: string }) {
  const hydrated = useHydrated();
  const dust = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: (i * 37) % 100,
        size: 1.5 + ((i * 13) % 5),
        delay: (i * 0.9) % 14,
        duration: 14 + ((i * 7) % 12),
        dx: ((i % 5) - 2) * 30,
        opacity: 0.25 + ((i % 4) * 0.14),
      })),
    [count],
  );
  if (!hydrated) return null;
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {dust.map((d) => (
        <span
          key={d.id}
          className="absolute bottom-[-10vh] rounded-full bg-gold"
          style={{
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            opacity: d.opacity,
            filter: "blur(0.4px)",
            boxShadow: "0 0 8px 1px var(--gold)",
            animation: `emberRise ${d.duration}s linear ${d.delay}s infinite`,
            ["--dx" as string]: `${d.dx}px`,
          }}
        />
      ))}
    </div>
  );
}

export function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-4", className)} aria-hidden>
      <span className="hairline w-16 sm:w-28" />
      <svg width="26" height="26" viewBox="0 0 24 24" className="text-gold">
        <path
          d="M12 2c1.6 4 4.4 6.8 8.4 8.4-4 1.6-6.8 4.4-8.4 8.4-1.6-4-4.4-6.8-8.4-8.4C7.6 8.8 10.4 6 12 2Z"
          fill="currentColor"
          opacity="0.85"
        />
      </svg>
      <span className="hairline w-16 sm:w-28" />
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="block text-[0.62rem] tracking-luxe uppercase text-gold/80 sm:text-xs">
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-5 text-balance text-4xl leading-[1.08] text-champagne sm:text-6xl lg:text-7xl">
        {title}
      </h2>
      <Ornament className="mt-7" />
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className,
  tone = "dark",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "wine" | "deep" | "ivory";
}) {
  const tones: Record<string, string> = {
    dark: "bg-royal",
    wine: "bg-[linear-gradient(180deg,var(--midnight),var(--wine)_50%,var(--midnight))]",
    deep: "bg-[radial-gradient(120%_90%_at_50%_0%,var(--wine),var(--midnight)_65%)]",
    ivory:
      "bg-[linear-gradient(180deg,var(--midnight),oklch(0.96_0.02_85)_50%,var(--midnight))]",
  };
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:py-40",
        tones[tone],
        className,
      )}
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function GoldButton({
  children,
  onClick,
  className,
  type = "button",
  variant = "solid",
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  variant?: "solid" | "ghost";
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-colors sm:text-xs shadow-md",
        variant === "solid"
          ? "bg-[image:var(--gradient-gold)] text-white gold-glow"
          : "border border-gold/45 text-champagne hover:border-gold hover:bg-gold/10",
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
      {variant === "solid" && (
        <span
          aria-hidden
          className="absolute inset-y-0 -left-1/3 w-1/3 bg-white/35 blur-md"
          style={{ animation: "shimmerSweep 3.6s ease-in-out infinite" }}
        />
      )}
    </motion.button>
  );
}

/* ---------- inline editing ---------- */

export function EditableText({
  value,
  onChange,
  multiline,
  className,
  placeholder,
  as: As = "p",
}: {
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  className?: string;
  placeholder?: string;
  as?: "p" | "h1" | "h2" | "h3" | "span" | "div";
}) {
  const { editing } = useEditMode();
  if (!editing) {
    return (
      <As className={cn("whitespace-pre-line", className)}>{value || placeholder || ""}</As>
    );
  }
  const shared =
    "w-full rounded-md border border-gold/40 bg-white/90 px-3 py-2 text-foreground outline-none focus:border-gold shadow-sm";
  return multiline ? (
    <textarea
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      rows={Math.max(4, value.split("\n").length + 1)}
      className={cn(shared, "resize-y", className)}
    />
  ) : (
    <input
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={cn(shared, className)}
    />
  );
}

/* ---------- brother / sister photo uploads ---------- */

export function PhotoUploadCard({
  who,
  fallback,
  className,
}: {
  who: "brother" | "sister";
  fallback: string;
  className?: string;
}) {
  const story = useStory();
  const key = who === "brother" ? "brotherPhoto" : "sisterPhoto";
  const photo = story[key];
  const label = who === "brother" ? "Brother Photo" : "Sister Photo";

  const pick = async (file?: File) => {
    if (!file) return;
    updateStory({ [key]: await uploadMedia(file) } as never);
  };

  return (
    <div className={cn("glass-panel rounded-xl p-4", className)}>
      <Eyebrow>{label}</Eyebrow>
      <div className="mt-3 flex items-center gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-full border border-gold/40">
          <img
            src={photo || fallback}
            alt={`${label} preview`}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="cursor-pointer rounded-full bg-[image:var(--gradient-gold)] px-4 py-2 text-[0.55rem] uppercase tracking-[0.2em] text-primary-foreground gold-glow">
            {photo ? `Change ${who === "brother" ? "Brother" : "Sister"} Photo` : `Upload ${who === "brother" ? "Brother" : "Sister"} Photo`}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => pick(e.target.files?.[0])}
            />
          </label>
          {photo && (
            <button
              onClick={() => updateStory({ [key]: "" } as never)}
              className="rounded-full border border-gold/35 px-4 py-2 text-[0.55rem] uppercase tracking-[0.2em] text-champagne/75 hover:border-gold"
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
