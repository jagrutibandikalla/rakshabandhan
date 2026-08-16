import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { X, Upload, RotateCcw, Check, Sparkles, Image as ImageIcon } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import usImg from "@/assets/us.jpg";
import supportImg from "@/assets/support.jpg";
import hugImg from "@/assets/hug.jpg";
import sweetsImg from "@/assets/sweets.jpg";
import { fileToDataUrl, uploadMedia, resetStory, updateStory, useStory } from "@/lib/story";
import { Eyebrow, GoldButton } from "./ui";

type PhotoItem = {
  key: keyof Pick<
    import("@/lib/story").Story,
    "homePhoto" | "usPhoto" | "supportPhoto" | "strengthPhoto" | "hugPhoto" | "sweetsPhoto"
  >;
  label: string;
  location: string;
  fallback: string;
};

const PHOTO_ITEMS: PhotoItem[] = [
  {
    key: "homePhoto",
    label: "Home Memory Photo",
    location: "Main landing hero background",
    fallback: heroImg,
  },
  {
    key: "usPhoto",
    label: "Our Story Photo (Us)",
    location: "Our Story — Chapter One section",
    fallback: usImg,
  },
  {
    key: "supportPhoto",
    label: "Our Story Photo (Support)",
    location: "Our Story — Hard Times section",
    fallback: supportImg,
  },
  {
    key: "strengthPhoto",
    label: "Strength Section Photo",
    location: "Strength & Home section",
    fallback: hugImg,
  },
  {
    key: "sweetsPhoto",
    label: "Gift Box Sweets Photo",
    location: "Inside the opened Gift Box",
    fallback: sweetsImg,
  },
  {
    key: "hugPhoto",
    label: "Celebration Hug Photo",
    location: "Finale hug section",
    fallback: hugImg,
  },
];

export function CustomizeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const story = useStory();
  const [activeTab, setActiveTab] = useState<"photos" | "text">("photos");

  const pickPhoto = async (key: PhotoItem["key"], file?: File) => {
    if (!file) return;
    const url = await uploadMedia(file);
    updateStory({ [key]: url });
  };

  const removePhoto = (key: PhotoItem["key"]) => {
    updateStory({ [key]: "" });
  };

  const fieldStyle =
    "w-full rounded-xl border border-gold/30 bg-midnight/80 px-4 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold/50";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-midnight/90 p-4 backdrop-blur-xl sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel flex max-h-[90svh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-gold/40 lux-shadow"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gold/20 px-6 py-5 sm:px-8">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-gold" />
                  <Eyebrow>Single Customization Center</Eyebrow>
                </div>
                <h2 className="mt-1 font-display text-2xl text-champagne sm:text-3xl">
                  Customize Your Gift
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close Customize Panel"
                className="grid size-10 place-items-center rounded-full border border-gold/30 text-champagne transition-colors hover:border-gold hover:bg-gold/10"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Sub-header navigation tabs */}
            <div className="flex border-b border-gold/15 bg-midnight/40 px-6 py-3 sm:px-8">
              <button
                onClick={() => setActiveTab("photos")}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs uppercase tracking-[0.2em] transition-all ${
                  activeTab === "photos"
                    ? "bg-[image:var(--gradient-gold)] text-primary-foreground font-medium gold-glow"
                    : "text-champagne/70 hover:text-gold"
                }`}
              >
                <ImageIcon className="size-3.5" /> Replace Photos ({PHOTO_ITEMS.length})
              </button>
              <button
                onClick={() => setActiveTab("text")}
                className={`ml-3 flex items-center gap-2 rounded-full px-5 py-2 text-xs uppercase tracking-[0.2em] transition-all ${
                  activeTab === "text"
                    ? "bg-[image:var(--gradient-gold)] text-primary-foreground font-medium gold-glow"
                    : "text-champagne/70 hover:text-gold"
                }`}
              >
                Names & Signature
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8">
              {activeTab === "photos" && (
                <div className="space-y-6">
                  <p className="text-xs leading-relaxed text-ivory/60">
                    Replace every AI personal photo on the website with your own memory photos. Preview
                    your current photo and click <strong className="text-gold">Replace Photo</strong> to upload a new one.
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {PHOTO_ITEMS.map((item) => {
                      const currentPhoto = story[item.key] || item.fallback;
                      const isCustom = Boolean(story[item.key]);

                      return (
                        <div
                          key={item.key}
                          className="glass-panel flex flex-col justify-between rounded-2xl border border-gold/25 p-4 transition-all hover:border-gold/50"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-display text-lg text-champagne">
                                  {item.label}
                                </h3>
                                <p className="text-[0.68rem] text-gold/70">{item.location}</p>
                              </div>
                              {isCustom && (
                                <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[0.55rem] uppercase tracking-wider text-gold">
                                  Customized
                                </span>
                              )}
                            </div>

                            {/* Image Thumbnail Preview */}
                            <div className="relative mt-3 h-36 w-full overflow-hidden rounded-xl border border-gold/30 bg-black/40">
                              <img
                                src={currentPhoto}
                                alt={item.label}
                                className="size-full object-cover"
                              />
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-2">
                            <label className="flex-1 cursor-pointer">
                              <span className="flex items-center justify-center gap-2 rounded-full bg-[image:var(--gradient-gold)] px-4 py-2 text-[0.62rem] uppercase tracking-[0.18em] text-primary-foreground font-medium gold-glow transition-transform hover:scale-[1.02] active:scale-[0.98]">
                                <Upload className="size-3" /> Replace Photo
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => pickPhoto(item.key, e.target.files?.[0])}
                              />
                            </label>

                            {isCustom && (
                              <button
                                onClick={() => removePhoto(item.key)}
                                title="Reset to default image"
                                className="rounded-full border border-gold/30 px-3 py-2 text-[0.62rem] uppercase tracking-wider text-champagne/70 hover:border-gold hover:text-gold"
                              >
                                Reset
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === "text" && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-gold/25 bg-midnight/50 p-6">
                    <h3 className="font-display text-xl text-champagne">Personal Names</h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs uppercase tracking-wider text-gold/80">
                          Brother's Name
                        </label>
                        <input
                          value={story.brotherName}
                          onChange={(e) => updateStory({ brotherName: e.target.value })}
                          placeholder="e.g. Anna, Bhaiya, Rahul"
                          className={fieldStyle}
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-xs uppercase tracking-wider text-gold/80">
                          Sister's Name
                        </label>
                        <input
                          value={story.sisterName}
                          onChange={(e) => updateStory({ sisterName: e.target.value })}
                          placeholder="e.g. Chelli, Jagruti"
                          className={fieldStyle}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gold/25 bg-midnight/50 p-6">
                    <h3 className="font-display text-xl text-champagne">Letter Signature Name</h3>
                    <p className="mt-1 text-xs text-ivory/60">
                      This custom name will be rendered at the end of the letter as:{" "}
                      <span className="font-hand text-lg text-gold">
                        "From Your {story.sisterSignatureName || "Annoying Chelli"}"
                      </span>
                    </p>
                    <div className="mt-4">
                      <label className="mb-2 block text-xs uppercase tracking-wider text-gold/80">
                        Letter Signature
                      </label>
                      <input
                        value={story.sisterSignatureName}
                        onChange={(e) => updateStory({ sisterSignatureName: e.target.value })}
                        placeholder="Annoying Chelli"
                        className={fieldStyle}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-gold/20 bg-midnight/60 px-6 py-4 sm:px-8">
              <button
                onClick={() => {
                  if (confirm("Reset all photo replacements and custom names to defaults?")) {
                    resetStory();
                  }
                }}
                className="flex items-center gap-1.5 text-xs text-ivory/50 transition-colors hover:text-destructive"
              >
                <RotateCcw className="size-3.5" /> Reset All Customizations
              </button>

              <GoldButton onClick={onClose} className="px-6 py-2.5 text-xs">
                <Check className="mr-1.5 inline size-3.5" /> Done
              </GoldButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
