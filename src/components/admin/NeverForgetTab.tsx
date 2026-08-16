import { useState } from "react";
import { Sparkles, Upload, Loader2, Save, Image as ImageIcon } from "lucide-react";
import { Story } from "@/lib/story";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { showToast } from "./ToastNotification";

interface NeverForgetTabProps {
  story: Story;
  onUpdateStory: (patch: Partial<Story>) => void;
}

export function NeverForgetTab({ story, onUpdateStory }: NeverForgetTabProps) {
  const [heading, setHeading] = useState(story.unsaidHeading || "Things I Don't Always Say.");
  const [body, setBody] = useState(story.unsaidBody || "");
  const [quote0, setQuote0] = useState(story.unsaidQuotes?.[0] || "");
  const [quote1, setQuote1] = useState(story.unsaidQuotes?.[1] || "");
  const [quote2, setQuote2] = useState(story.unsaidQuotes?.[2] || "");

  const [supportPhoto, setSupportPhoto] = useState(story.supportPhoto || "");
  const [strengthPhoto, setStrengthPhoto] = useState(story.strengthPhoto || "");
  const [hugPhoto, setHugPhoto] = useState(story.hugPhoto || "");
  const [usPhoto, setUsPhoto] = useState(story.usPhoto || "");

  const [uploading, setUploading] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handlePhotoUpload = async (key: string, file?: File) => {
    if (!file) return;
    setUploading(key);
    try {
      const url = await uploadToCloudinary(file);
      if (key === "supportPhoto") setSupportPhoto(url);
      if (key === "strengthPhoto") setStrengthPhoto(url);
      if (key === "hugPhoto") setHugPhoto(url);
      if (key === "usPhoto") setUsPhoto(url);
      onUpdateStory({ [key]: url });
      showToast("Photo uploaded to Cloudinary & saved to Firebase", "success");
    } catch (err) {
      showToast("Failed to upload photo", "error");
    } finally {
      setUploading(null);
    }
  };

  const handleSaveText = () => {
    setSaving(true);
    try {
      onUpdateStory({
        unsaidHeading: heading,
        unsaidBody: body,
        unsaidQuotes: [quote0, quote1, quote2].filter(Boolean),
        supportPhoto,
        strengthPhoto,
        hugPhoto,
        usPhoto,
      });
      showToast("Never Forget section saved successfully", "success");
    } catch (err) {
      showToast("Error saving changes", "error");
    } finally {
      setSaving(false);
    }
  };

  const photos = [
    { key: "usPhoto", label: "US Photo (Hero Section)", current: usPhoto },
    { key: "supportPhoto", label: "Support Photo (Being Siblings)", current: supportPhoto },
    { key: "strengthPhoto", label: "Strength Photo (When Life Gets Hard)", current: strengthPhoto },
    { key: "hugPhoto", label: "Hug Photo (Finale Hug)", current: hugPhoto },
  ];

  return (
    <div className="space-y-6">
      {/* Featured Photo Upload Cards */}
      <div className="rounded-2xl border border-gold/20 bg-midnight/60 p-6 backdrop-blur-md space-y-4">
        <h3 className="font-serif text-lg font-bold text-ivory flex items-center gap-2">
          <Sparkles className="size-5 text-gold" /> Featured Memory Photos
        </h3>
        <p className="text-xs text-ivory/60">
          Upload or replace section photos used in the main memory cards. Images upload to Cloudinary and sync to Firebase.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((p) => (
            <div
              key={p.key}
              className="flex flex-col justify-between rounded-xl border border-gold/20 bg-black/40 p-4 space-y-3"
            >
              <span className="text-xs font-semibold text-gold/90">{p.label}</span>

              <div className="relative h-36 overflow-hidden rounded-lg border border-gold/30 bg-black/60">
                {p.current ? (
                  <img src={p.current} alt={p.label} className="size-full object-contain" />
                ) : (
                  <div className="flex size-full items-center justify-center text-ivory/40 text-xs">
                    No image set
                  </div>
                )}
              </div>

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gold/30 bg-gold/10 px-3 py-2 text-xs font-semibold text-gold hover:bg-gold hover:text-midnight transition-all">
                {uploading === p.key ? (
                  <>
                    <Loader2 className="size-3.5 animate-spin" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload className="size-3.5" />
                    <span>{p.current ? "Replace Image" : "Upload Image"}</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploading === p.key}
                  onChange={(e) => handlePhotoUpload(p.key, e.target.files?.[0])}
                  className="hidden"
                />
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Unsaid Words & Special Quotes Section */}
      <div className="rounded-2xl border border-gold/20 bg-midnight/60 p-6 backdrop-blur-md space-y-5">
        <h3 className="font-serif text-lg font-bold text-ivory">Things I Don't Always Say</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gold/80 mb-1">Section Heading</label>
            <input
              type="text"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gold/80 mb-1">Main Body Text</label>
            <textarea
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-medium text-gold/80">3 Special Bullet Points</label>
            <input
              type="text"
              value={quote0}
              onChange={(e) => setQuote0(e.target.value)}
              placeholder="Bullet point 1..."
              className="w-full rounded-xl border border-gold/20 bg-black/40 px-4 py-2 text-xs text-ivory outline-none focus:border-gold"
            />
            <input
              type="text"
              value={quote1}
              onChange={(e) => setQuote1(e.target.value)}
              placeholder="Bullet point 2..."
              className="w-full rounded-xl border border-gold/20 bg-black/40 px-4 py-2 text-xs text-ivory outline-none focus:border-gold"
            />
            <input
              type="text"
              value={quote2}
              onChange={(e) => setQuote2(e.target.value)}
              placeholder="Bullet point 3..."
              className="w-full rounded-xl border border-gold/20 bg-black/40 px-4 py-2 text-xs text-ivory outline-none focus:border-gold"
            />
          </div>
        </div>

        <div className="flex justify-end pt-3">
          <button
            onClick={handleSaveText}
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold to-amber-600 px-5 py-2.5 text-xs font-semibold text-midnight shadow-md shadow-gold/20 hover:brightness-110"
          >
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            <span>Save Section Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
}
