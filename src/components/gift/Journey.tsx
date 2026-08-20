import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect } from "react";
import { Plus, X, ChevronLeft, ChevronRight, Trash2, ImagePlus, Pencil } from "lucide-react";
import {
  CHAPTERS,
  fileToDataUrl,
  uploadMedia,
  uid,
  updateStory,
  useStory,
  type Memory,
} from "@/lib/story";
import { Eyebrow, GoldButton, Ornament, Reveal, Section, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";

function MemoryDialog({
  open,
  onClose,
  onSave,
  initialMemory,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (m: Memory) => void;
  initialMemory?: Memory | null;
}) {
  const [form, setForm] = useState<Memory>({
    id: "",
    title: "",
    date: "",
    description: "",
    chapter: CHAPTERS[0] as string,
  });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      if (initialMemory) {
        setForm({ ...initialMemory });
      } else {
        setForm({
          id: "",
          title: "",
          date: "",
          description: "",
          chapter: CHAPTERS[0] as string,
        });
      }
    }
  }, [open, initialMemory]);

  const pickFile = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    const url = await uploadMedia(file);
    setForm((f) => ({
      ...f,
      mediaUrl: url,
      mediaType: file.type.startsWith("video") ? "video" : "image",
    }));
    setBusy(false);
  };

  const submit = () => {
    if (!form.title.trim()) return;
    onSave({ ...form, id: form.id || uid() });
    setForm({ id: "", title: "", date: "", description: "", chapter: CHAPTERS[0] as string });
    onClose();
  };

  const field =
    "w-full rounded-lg border border-gold/30 bg-white/90 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold shadow-sm";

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
                <Eyebrow>{initialMemory ? "Edit memory" : "Add to our journey"}</Eyebrow>
                <h3 className="mt-2 font-display text-3xl text-champagne">
                  {initialMemory ? "Edit Your Memory" : "A New Memory"}
                </h3>
              </div>
              <button onClick={onClose} aria-label="Close" className="text-gold/70 hover:text-gold">
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-7 space-y-4">
              <input
                className={field}
                placeholder="Memory title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              <input
                type="date"
                className={field}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
              <select
                className={field}
                value={form.chapter}
                onChange={(e) => setForm({ ...form, chapter: e.target.value })}
              >
                {CHAPTERS.map((c) => (
                  <option key={c} value={c} className="bg-white text-foreground">
                    {c}
                  </option>
                ))}
              </select>
              <textarea
                className={cn(field, "min-h-28 resize-y")}
                placeholder="Write the story behind it…"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />

              <label className="flex cursor-pointer items-center justify-center gap-3 rounded-lg border border-dashed border-gold/40 px-4 py-6 text-xs uppercase tracking-[0.2em] text-champagne/70 hover:border-gold">
                <ImagePlus className="size-4 text-gold" />
                {busy ? "Loading…" : form.mediaUrl ? "Media added — change" : "Upload photo or video"}
                <input
                  type="file"
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={(e) => pickFile(e.target.files?.[0])}
                />
              </label>

              {form.mediaUrl && (
                <div className="space-y-2">
                  {form.mediaType === "image" && (
                    <div className="w-full overflow-hidden rounded-xl border border-gold/25 bg-midnight/80 p-1 flex items-center justify-center">
                      <img src={form.mediaUrl} alt="" className="max-h-64 w-full object-contain rounded-lg" />
                    </div>
                  )}
                  {form.mediaType === "video" && (
                    <video src={form.mediaUrl} controls className="max-h-64 w-full rounded-lg object-contain" />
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
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <GoldButton variant="ghost" onClick={onClose}>
                Cancel
              </GoldButton>
              <GoldButton onClick={submit}>
                {initialMemory ? "Save Changes" : "Save Memory"}
              </GoldButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function JourneySection() {
  const story = useStory();
  const [open, setOpen] = useState(false);
  const [editingMemory, setEditingMemory] = useState<Memory | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const handleAdd = () => {
    setEditingMemory(null);
    setOpen(true);
  };

  const handleEdit = (m: Memory) => {
    setEditingMemory(m);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingMemory(null);
  };

  const save = (m: Memory) => {
    const exists = story.memories.some((item) => item.id === m.id);
    if (exists) {
      updateStory({
        memories: story.memories.map((item) => (item.id === m.id ? m : item)),
      });
    } else {
      updateStory({
        memories: [...story.memories, m],
      });
    }
  };

  const remove = (id: string) =>
    updateStory({ memories: story.memories.filter((m) => m.id !== id) });

  const gallery = story.memories.filter((m) => m.mediaUrl);
  const active = lightbox !== null ? gallery[lightbox] : null;
  const step = (dir: number) =>
    setLightbox((i) => (i === null ? null : (i + dir + gallery.length) % gallery.length));

  return (
    <>
      <Section id="journey" tone="deep">
        <SectionHeading eyebrow="A timeline of us" title="Our Journey" />

        <Reveal className="mt-10 text-center">
          <GoldButton onClick={handleAdd}>
            <Plus className="mr-2 inline size-3.5" /> Add Memory
          </GoldButton>
        </Reveal>

        <div className="relative mt-20">
          <span className="absolute left-4 top-0 h-full w-px bg-[linear-gradient(to_bottom,transparent,var(--gold),transparent)] opacity-40 lg:left-1/2" />
          <div className="space-y-14">
            {CHAPTERS.map((chapter, ci) => {
              const items = story.memories.filter((m) => m.chapter === chapter);
              return (
                <Reveal key={chapter} delay={0.05 * ci}>
                  <div
                    className={cn(
                      "relative pl-12 lg:w-1/2 lg:pl-0",
                      ci % 2 ? "lg:ml-auto lg:pl-16" : "lg:pr-16 lg:text-right",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute left-2.5 top-2 size-3 rounded-full bg-gold gold-glow",
                        ci % 2 ? "lg:-left-1.5" : "lg:left-auto lg:-right-1.5",
                      )}
                    />
                    <Eyebrow>{chapter.split("—")[0]}</Eyebrow>
                    <h3 className="mt-2 font-display text-3xl text-champagne sm:text-4xl">
                      {chapter.split("—")[1]}
                    </h3>
                    {items.length === 0 ? (
                      <p className="mt-3 text-sm text-ivory/45">
                        No memories yet — waiting for your story.
                      </p>
                    ) : (
                      <div className="mt-5 space-y-4">
                        {items.map((m) => (
                          <div key={m.id} className="glass-panel rounded-xl p-5 text-left">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <p className="font-display text-2xl text-champagne">{m.title}</p>
                                {m.date && (
                                  <p className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-gold/70">
                                    {m.date}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleEdit(m)}
                                  aria-label="Edit memory"
                                  className="text-ivory/35 transition-colors hover:text-gold"
                                >
                                  <Pencil className="size-4" />
                                </button>
                                <button
                                  onClick={() => remove(m.id)}
                                  aria-label="Delete memory"
                                  className="text-ivory/35 transition-colors hover:text-destructive"
                                >
                                  <Trash2 className="size-4" />
                                </button>
                              </div>
                            </div>
                            {m.description && (
                              <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                                {m.description}
                              </p>
                            )}
                            {m.mediaUrl && m.mediaType === "image" && (
                              <div className="mt-4 flex w-full items-center justify-center overflow-hidden rounded-xl border border-gold/20 bg-white/80 p-1.5 shadow-md">
                                <img
                                  src={m.mediaUrl}
                                  alt={m.title}
                                  loading="lazy"
                                  className="max-h-[460px] w-full rounded-lg object-contain transition-transform duration-500"
                                />
                              </div>
                            )}
                            {m.mediaUrl && m.mediaType === "video" && (
                              <div className="mt-4 flex w-full items-center justify-center overflow-hidden rounded-xl border border-gold/20 bg-white/80 p-1.5 shadow-md">
                                <video
                                  src={m.mediaUrl}
                                  controls
                                  className="max-h-[460px] w-full rounded-lg object-contain"
                                />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      <Section tone="wine">
        <SectionHeading eyebrow="The wall" title="Memories I Never Want To Forget." />
        {gallery.length === 0 ? (
          <Reveal className="mt-14 text-center">
            <p className="mx-auto max-w-md text-ivory/55">
              Every photo and video you add above appears here, in a gallery made only for the two
              of you.
            </p>
          </Reveal>
        ) : (
          <div className="mt-14 columns-1 gap-3.5 sm:columns-2 lg:columns-3 [&>*]:mb-3.5">
            {gallery.map((m, i) => (
              <Reveal key={m.id} delay={i * 0.05} className="break-inside-avoid">
                <motion.button
                  onClick={() => setLightbox(i)}
                  whileHover={{ y: -4 }}
                  className="group relative block w-full overflow-hidden rounded-xl border border-gold/20 bg-white/90 dark:bg-black/90 p-0.5 transition-all hover:border-gold/40 hover:shadow-lg hover:shadow-gold/15"
                >
                  {m.mediaType === "video" ? (
                    <video
                      src={m.mediaUrl}
                      className="w-full h-auto rounded-lg block"
                      muted
                    />
                  ) : (
                    <img
                      src={m.mediaUrl}
                      alt={m.title}
                      loading="lazy"
                      className="w-full h-auto rounded-lg block transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                  <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(255,255,255,0.95),transparent_85%)] dark:bg-[linear-gradient(to_top,rgba(0,0,0,0.95),rgba(0,0,0,0.6)_50%,transparent_100%)] p-3 text-left">
                    <span className="block font-display text-lg text-champagne leading-tight">{m.title}</span>
                    {m.date && (
                      <span className="mt-0.5 block text-[0.55rem] uppercase tracking-[0.2em] text-gold/80">
                        {m.date}
                      </span>
                    )}
                  </span>
                </motion.button>
              </Reveal>
            ))}
          </div>
        )}
        <Ornament className="mt-16" />
      </Section>

      <MemoryDialog open={open} onClose={handleClose} onSave={save} initialMemory={editingMemory} />

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black/75 p-4 backdrop-blur-lg"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute right-5 top-5 text-gold"
              aria-label="Close"
              onClick={() => setLightbox(null)}
            >
              <X className="size-6" />
            </button>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[75svh] w-full max-w-4xl"
            >
              {active.mediaType === "video" ? (
                <video src={active.mediaUrl} controls className="max-h-[75svh] w-full rounded-xl object-contain" />
              ) : (
                <div className="flex items-center justify-center max-h-[75svh] overflow-hidden rounded-xl bg-white/90 dark:bg-black/90 p-2 border border-gold/30">
                  <img
                    src={active.mediaUrl}
                    alt={active.title}
                    className="max-h-[75svh] max-w-full object-contain rounded-lg"
                  />
                </div>
              )}
              <div className="mt-6 text-center">
                <h3 className="font-display text-3xl text-champagne">{active.title}</h3>
                {active.date && (
                  <p className="mt-1 text-[0.6rem] uppercase tracking-[0.24em] text-gold/80">
                    {active.date}
                  </p>
                )}
                {active.description && (
                  <p className="mx-auto mt-4 max-w-xl text-sm text-ivory/70">
                    {active.description}
                  </p>
                )}
              </div>
            </motion.div>
            {gallery.length > 1 && (
              <div
                className="mt-8 flex items-center gap-6"
                onClick={(e) => e.stopPropagation()}
              >
                <button onClick={() => step(-1)} aria-label="Previous" className="text-gold">
                  <ChevronLeft className="size-7" />
                </button>
                <button onClick={() => step(1)} aria-label="Next" className="text-gold">
                  <ChevronRight className="size-7" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

