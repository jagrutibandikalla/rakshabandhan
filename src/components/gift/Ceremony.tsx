import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect } from "react";
import { Plus, X, Mic, Square, Pencil, Trash2 } from "lucide-react";
import hugImg from "@/assets/hug.jpg";
import rakhiImg from "@/assets/rakhi.png";
import { fileToDataUrl, uploadMedia, uid, updateStory, useStory, useEditMode, type BrotherResponse } from "@/lib/story";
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

const STEPS = ["Tilak", "Akshata", "The Rakhi", "A sweet", "A blessing"];

export function RakhiCeremony() {
  const [tied, setTied] = useState(false);
  const [step, setStep] = useState(-1);

  const tie = () => {
    setTied(true);
    STEPS.forEach((_, i) => setTimeout(() => setStep(i), 900 * (i + 1)));
  };

  return (
    <Section id="rakhi" tone="deep">
      <GoldDust count={20} />
      <SectionHeading eyebrow="The ceremony" title="Tie The Rakhi" />

      <div className="mt-16 grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-lg">
          {/* Main Visual: Brother's Wrist with Physical Rakhi Wrapped Directly Around It */}
          <div className="relative flex min-h-[300px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-gold/30 bg-[radial-gradient(ellipse_at_center,#ffffff,var(--midnight)_75%)] p-6 lux-shadow">
            
            {/* Realistic Brother's Wrist Structure */}
            <div className="relative flex h-32 w-full max-w-xs items-center justify-center rounded-full bg-[linear-gradient(180deg,oklch(0.66_0.06_60),oklch(0.48_0.06_52))] shadow-[0_12px_36px_rgba(0,0,0,0.6),inset_0_2px_10px_rgba(255,255,255,0.2)] border border-gold/25">
              
              {/* Wrist skin contours and highlight */}
              <div className="absolute inset-x-0 top-0 h-4 bg-white/10 blur-sm rounded-t-full pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-4 bg-black/25 blur-sm rounded-b-full pointer-events-none" />

              {/* One Continuous Rakhi Thread Band: Spans seamlessly across the entire wrist */}
              <motion.div
                initial={false}
                animate={
                  tied
                    ? { opacity: 1, scaleX: 1, scaleY: 1, y: 0 }
                    : { opacity: 0.85, scaleX: 0.94, scaleY: 0.85, y: -6 }
                }
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-2 h-3.5 rounded-full bg-[linear-gradient(90deg,oklch(0.42_0.18_25_/_0.8),oklch(0.48_0.18_25),oklch(0.78_0.14_85),oklch(0.48_0.18_25),oklch(0.42_0.18_25_/_0.8))] shadow-[0_4px_12px_rgba(0,0,0,0.6)] border-y border-gold/50 flex items-center justify-center overflow-hidden z-10"
              >
                {/* Continuous braided silk thread pattern */}
                <span className="h-0.5 w-full bg-[repeating-linear-gradient(90deg,var(--gold)_0px,var(--gold)_4px,transparent_4px,transparent_8px)] opacity-70" />
              </motion.div>

              {/* Animated Tied Knot at edges when tied */}
              <AnimatePresence>
                {tied && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="absolute inset-x-1.5 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20"
                  >
                    <span className="size-3.5 rounded-full bg-[image:var(--gradient-gold)] shadow-[0_2px_6px_rgba(0,0,0,0.7)] border border-gold" />
                    <span className="size-3.5 rounded-full bg-[image:var(--gradient-gold)] shadow-[0_2px_6px_rgba(0,0,0,0.7)] border border-gold" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Contact Shadow directly on wrist skin under Centerpiece */}
              <div className="absolute size-24 rounded-full bg-black/55 blur-md translate-y-1" />

              {/* Single Physical Traditional Gold & Maroon Rakhi Centerpiece */}
              <motion.div
                initial={false}
                animate={
                  tied
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0.7, y: -18, scale: 0.92 }
                }
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20 grid size-32 place-items-center"
              >
                <img
                  src={rakhiImg}
                  alt="Traditional gold and maroon rakhi tied directly on wrist"
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="size-32 object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.7)]"
                />
              </motion.div>
            </div>

            {tied && <GoldDust count={20} />}
          </div>

          <div className="mt-8 text-center">
            {!tied ? (
              <GoldButton onClick={tie}>Tie Your Rakhi</GoldButton>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-center"
              >
                <p className="font-display text-3xl text-champagne sm:text-4xl">
                  Rakhi tied on your hand.
                </p>
                <p className="mt-1 font-hand text-2xl text-gold sm:text-3xl">
                  Love & prayers sealed forever ❤️
                </p>
              </motion.div>
            )}
          </div>
        </Reveal>

        <div className="space-y-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s}
              animate={{
                opacity: step >= i ? 1 : 0.3,
                x: step >= i ? 0 : -12,
              }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 border-b border-gold/15 pb-4"
            >
              <span className="font-display text-2xl text-gold/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-lg text-ivory/80">{s}</span>
              {step >= i && <span className="ml-auto text-xs text-gold">✓</span>}
            </motion.div>
          ))}
          <p className="pt-4 text-sm text-ivory/55">
            A thread, a little rice, something sweet — and a promise that has never needed words.
          </p>
        </div>
      </div>
    </Section>
  );
}

export function WishesSection() {
  const story = useStory();
  const { editing } = useEditMode();

  return (
    <Section id="wishes" tone="wine">
      <SectionHeading eyebrow="From my heart" title="My Rakshabandhan Wishes For You." />
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {story.wishes.map((w, i) => (
          <Reveal key={i} delay={i * 0.07}>
            <motion.div
              whileHover={{ y: -8 }}
              className="glass-panel relative h-full rounded-xl p-7"
            >
              <span className="font-display text-4xl text-gold/40">✦</span>
              <EditableText
                multiline
                value={w}
                onChange={(v) => {
                  const next = [...story.wishes];
                  next[i] = v;
                  updateStory({ wishes: next });
                }}
                className="mt-4 text-pretty text-lg leading-relaxed text-ivory/80"
              />
              {editing && (
                <button
                  aria-label="Remove wish"
                  onClick={() => updateStory({ wishes: story.wishes.filter((_, j) => j !== i) })}
                  className="absolute right-4 top-4 text-ivory/40 hover:text-destructive"
                >
                  <X className="size-4" />
                </button>
              )}
            </motion.div>
          </Reveal>
        ))}
      </div>
      {editing && (
        <div className="mt-10 text-center">
          <GoldButton
            variant="ghost"
            onClick={() => updateStory({ wishes: [...story.wishes, "My new wish for you…"] })}
          >
            <Plus className="mr-2 inline size-3.5" /> Add a wish
          </GoldButton>
        </div>
      )}
    </Section>
  );
}

const REACTIONS = ["❤️", "🥹", "😂", "🙏", "🤗"];

function ResponseDialog({
  open,
  onClose,
  onSave,
  initialResponse,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (resp: BrotherResponse) => void;
  initialResponse?: BrotherResponse | null;
}) {
  const [form, setForm] = useState<BrotherResponse>({
    id: "",
    message: "",
    signature: "",
    reaction: "❤️",
  });
  const [recording, setRecording] = useState(false);
  const [recorder, setRecorder] = useState<MediaRecorder | null>(null);

  useEffect(() => {
    if (open) {
      if (initialResponse) {
        setForm({ ...initialResponse });
      } else {
        setForm({
          id: "",
          message: "",
          signature: "",
          reaction: "❤️",
        });
      }
    }
  }, [open, initialResponse]);

  const upload = async (file?: File) => {
    if (!file) return;
    const url = await uploadMedia(file);
    setForm((f) => ({
      ...f,
      mediaUrl: url,
      mediaType: file.type.startsWith("video")
        ? "video"
        : file.type.startsWith("audio")
          ? "audio"
          : "image",
    }));
  };

  const record = async () => {
    if (recording && recorder) {
      recorder.stop();
      setRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: "audio/webm" });
        const url = await uploadMedia(new File([blob], "voice.webm", { type: "audio/webm" }));
        setForm((f) => ({ ...f, mediaUrl: url, mediaType: "audio" }));
      };
      rec.start();
      setRecorder(rec);
      setRecording(true);
    } catch {
      alert("Microphone access is needed to record a voice message.");
    }
  };

  const submit = () => {
    if (!form.message.trim() && !form.mediaUrl) return;
    onSave({ ...form, id: form.id || uid() });
    onClose();
  };

  const field =
    "w-full rounded-lg border border-gold/30 bg-white/90 px-4 py-3 text-foreground outline-none focus:border-gold shadow-sm";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel max-h-[88svh] w-full max-w-lg overflow-y-auto rounded-2xl p-7"
          >
            <div className="flex items-start justify-between">
              <div>
                <Eyebrow>{initialResponse ? "Edit reply" : "Write back"}</Eyebrow>
                <h3 className="mt-2 font-display text-3xl text-champagne">
                  {initialResponse ? "Edit Your Reply" : "A Reply From You"}
                </h3>
              </div>
              <button onClick={onClose} aria-label="Close" className="text-gold/70 hover:text-gold">
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write something back to your sister…"
                className={`${field} min-h-36 resize-y font-hand text-2xl`}
              />

              <div className="flex flex-wrap items-center gap-3">
                {REACTIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setForm({ ...form, reaction: r })}
                    className={`grid size-11 place-items-center rounded-full border text-xl transition-colors ${
                      form.reaction === r
                        ? "border-gold bg-gold/15"
                        : "border-gold/25 hover:border-gold/60"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <label className="cursor-pointer rounded-full border border-gold/35 px-5 py-2.5 text-[0.6rem] uppercase tracking-[0.2em] text-champagne/80 hover:border-gold">
                  Add photo or video
                  <input
                    type="file"
                    accept="image/*,video/*,audio/*"
                    className="hidden"
                    onChange={(e) => upload(e.target.files?.[0])}
                  />
                </label>
                <button
                  type="button"
                  onClick={record}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/35 px-5 py-2.5 text-[0.6rem] uppercase tracking-[0.2em] text-champagne/80 hover:border-gold"
                >
                  {recording ? <Square className="size-3.5 text-destructive" /> : <Mic className="size-3.5 text-gold" />}
                  {recording ? "Stop recording" : "Voice message"}
                </button>
              </div>

              {form.mediaUrl && (
                <div className="space-y-2">
                  {form.mediaType === "image" && (
                    <img src={form.mediaUrl} alt="" className="max-h-52 w-full rounded-lg object-cover" />
                  )}
                  {form.mediaType === "video" && (
                    <video src={form.mediaUrl} controls className="max-h-52 w-full rounded-lg object-cover" />
                  )}
                  {form.mediaType === "audio" && (
                    <audio src={form.mediaUrl} controls className="w-full" />
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => {
                        const { mediaUrl, mediaType, ...rest } = f;
                        return rest;
                      })
                    }
                    className="text-xs text-gold/70 transition-colors hover:text-gold hover:underline"
                  >
                    Remove media
                  </button>
                </div>
              )}

              <input
                value={form.signature}
                onChange={(e) => setForm({ ...form, signature: e.target.value })}
                placeholder="— sign it (e.g. Your Anna)"
                className={`${field} text-right font-hand text-2xl`}
              />
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <GoldButton variant="ghost" onClick={onClose}>
                Cancel
              </GoldButton>
              <GoldButton onClick={submit}>
                {initialResponse ? "Save Changes" : "Save Reply"}
              </GoldButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function BrotherResponseSection() {
  const story = useStory();
  const [open, setOpen] = useState(false);
  const [editingResponse, setEditingResponse] = useState<BrotherResponse | null>(null);

  const responses = story.responses || (story.response ? [story.response] : []);

  const handleAdd = () => {
    setEditingResponse(null);
    setOpen(true);
  };

  const handleEdit = (resp: BrotherResponse) => {
    setEditingResponse(resp);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingResponse(null);
  };

  const saveResponse = (resp: BrotherResponse) => {
    const list = story.responses || [];
    const exists = list.some((r) => r.id === resp.id);
    let next: BrotherResponse[];
    if (exists) {
      next = list.map((r) => (r.id === resp.id ? resp : r));
    } else {
      next = [...list, resp];
    }
    updateStory({ responses: next, response: next[0] || resp });
  };

  const deleteResponse = (id: string) => {
    if (window.confirm("Are you sure you want to delete this reply?")) {
      const list = (story.responses || []).filter((r) => r.id !== id);
      updateStory({ responses: list, response: list[0] || { id: "", message: "", signature: "" } });
    }
  };

  return (
    <Section tone="deep">
      <SectionHeading eyebrow="A reply from the other side" title="Now It's Your Turn." />

      <Reveal className="mt-8 text-center">
        <GoldButton onClick={handleAdd}>
          <Plus className="mr-2 inline size-3.5" /> Add A Reply
        </GoldButton>
      </Reveal>

      <div className="mx-auto mt-12 max-w-2xl space-y-8">
        {responses.length === 0 ? (
          <Reveal className="glass-panel rounded-2xl p-8 text-center text-ivory/60">
            <p>No replies yet — write back to your sister to share your love.</p>
          </Reveal>
        ) : (
          responses.map((item) => (
            <Reveal key={item.id} className="glass-panel relative rounded-2xl p-8 sm:p-11">
              <div className="flex items-center justify-between border-b border-gold/15 pb-4">
                <span className="text-3xl">{item.reaction || "❤️"}</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleEdit(item)}
                    aria-label="Edit reply"
                    className="flex items-center gap-1.5 rounded-full border border-gold/30 px-3 py-1.5 text-xs text-ivory/80 transition-colors hover:border-gold hover:text-gold"
                  >
                    <Pencil className="size-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => deleteResponse(item.id)}
                    aria-label="Delete reply"
                    className="flex items-center gap-1.5 rounded-full border border-gold/30 px-3 py-1.5 text-xs text-ivory/80 transition-colors hover:border-destructive hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" /> Delete
                  </button>
                </div>
              </div>

              {item.message && (
                <p className="mt-6 whitespace-pre-line font-hand text-2xl text-ivory/90 sm:text-3xl">
                  {item.message}
                </p>
              )}

              {item.mediaUrl && (
                <div className="mt-6">
                  {item.mediaType === "image" && (
                    <img src={item.mediaUrl} alt="" className="max-h-96 w-full rounded-xl object-cover" />
                  )}
                  {item.mediaType === "video" && (
                    <video src={item.mediaUrl} controls className="max-h-96 w-full rounded-xl object-cover" />
                  )}
                  {item.mediaType === "audio" && (
                    <audio src={item.mediaUrl} controls className="w-full" />
                  )}
                </div>
              )}

              {item.signature && (
                <p className="mt-6 text-right font-hand text-2xl text-gold sm:text-3xl">
                  — {item.signature}
                </p>
              )}
            </Reveal>
          ))
        )}
      </div>

      <ResponseDialog
        open={open}
        onClose={handleClose}
        onSave={saveResponse}
        initialResponse={editingResponse}
      />
    </Section>
  );
}

export function HugSection() {
  const story = useStory();
  const hugImageSrc = story.hugPhoto || hugImg;

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 text-center">
      <img
        src={hugImageSrc}
        alt="A brother and sister embracing, surrounded by golden light"
        loading="lazy"
        width={1600}
        height={1008}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.7),rgba(250,246,240,0.92))]" />
      <GoldDust count={24} />
      <div className="relative z-10 mx-auto max-w-2xl">
        <SequenceLines
          gap={1.1}
          className="space-y-8"
          itemClassName="font-display text-3xl text-champagne sm:text-4xl"
          lines={[
            "Some people are given to us by life.",
            "Some are given to us by family.",
            "And some become a part of our heart.",
          ]}
        />
        <Reveal delay={3.6}>
          <p className="mt-14 font-display text-6xl text-gold-gradient sm:text-7xl">
            You are all three.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function FinaleSection() {
  const story = useStory();
  const [showFinal, setShowFinal] = useState(false);

  return (
    <Section tone="deep" className="text-center">
      <GoldDust count={28} />
      <Reveal>
        <h2 className="text-balance font-display text-4xl leading-tight text-champagne sm:text-6xl lg:text-7xl">
          Happy Rakshabandhan,
          <span className="block text-gold-gradient">
            My Dearest {story.brotherName || "Brother"}
          </span>
        </h2>
      </Reveal>

      <SequenceLines
        gap={0.55}
        className="mx-auto mt-14 max-w-xl space-y-4"
        itemClassName="text-lg text-ivory/75 sm:text-xl"
        lines={[
          "Thank you for being my strength.",
          "Thank you for being my chaos.",
          "Thank you for being my protector.",
          "Thank you for being my biggest headache.",
          "And thank you for being my home.",
        ]}
      />

      <Reveal delay={0.4} className="mt-16">
        <p className="font-hand text-3xl text-gold sm:text-4xl">I may not always say it loudly…</p>
      </Reveal>

      <Reveal delay={1}>
        <p className="mt-6 font-display text-4xl text-champagne sm:text-5xl">
          …but I love you more than you know.
        </p>
      </Reveal>

      <AnimatePresence>
        {!showFinal ? (
          <motion.div key="cta" exit={{ opacity: 0 }} className="mt-14">
            <GoldButton onClick={() => setShowFinal(true)}>One last thing</GoldButton>
          </motion.div>
        ) : (
          <motion.div
            key="final"
            initial={{ opacity: 0, scale: 0.94, filter: "blur(16px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="mx-auto grid size-28 place-items-center rounded-full border border-gold/40 gold-glow"
            >
              <img
                src={rakhiImg}
                alt="A realistic traditional gold and maroon rakhi"
                loading="lazy"
                width={1024}
                height={1024}
                className="size-20 object-contain drop-shadow-[0_0_16px_oklch(0.78_0.13_85/0.4)]"
              />
            </motion.div>
            <p className="mt-10 font-display text-4xl text-champagne sm:text-6xl">
              Happy Rakshabandhan ❤️
            </p>
            <p className="mx-auto mt-10 max-w-xl whitespace-pre-line font-hand text-2xl text-gold/90">
              {`You are my brother.\nMy biggest irritation.\nMy safest place.\nMy strongest support.\nMy childhood.\nMy chaos.\nMy home.\nAnd one of the greatest gifts life has given me.`}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <Ornament className="mt-16" />
      <p className="mt-8 text-[0.55rem] uppercase tracking-[0.3em] text-ivory/40">
        Made with love by {story.sisterName || "your sister"}
      </p>
    </Section>
  );
}

export function PersonalisationBar() {
  return null;
}
