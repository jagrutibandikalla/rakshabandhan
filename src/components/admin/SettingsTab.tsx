import { useState } from "react";
import { Settings, Save, Plus, Trash2, Loader2, Sparkles, Heart } from "lucide-react";
import { Story } from "@/lib/story";
import { showToast } from "./ToastNotification";

interface SettingsTabProps {
  story: Story;
  onUpdateStory: (patch: Partial<Story>) => void;
}

export function SettingsTab({ story, onUpdateStory }: SettingsTabProps) {
  const [brotherName, setBrotherName] = useState(story.brotherName || "ANNA");
  const [sisterName, setSisterName] = useState(story.sisterName || "CHELLI");
  const [sisterSignatureName, setSisterSignatureName] = useState(story.sisterSignatureName || "Chelli");

  const [letterTitle, setLetterTitle] = useState(story.letterTitle || "");
  const [letterBody, setLetterBody] = useState(story.letterBody || "");
  const [letterSignature, setLetterSignature] = useState(story.letterSignature || "");

  const [wishes, setWishes] = useState<string[]>(story.wishes || []);
  const [newWish, setNewWish] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSaveAll = () => {
    setSaving(true);
    try {
      onUpdateStory({
        brotherName,
        sisterName,
        sisterSignatureName,
        letterTitle,
        letterBody,
        letterSignature,
        wishes,
      });
      showToast("Content & Name settings saved to Firebase", "success");
    } catch (err) {
      showToast("Error saving settings", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleAddWish = () => {
    if (!newWish.trim()) return;
    setWishes([...wishes, newWish.trim()]);
    setNewWish("");
    showToast("Wish added to list", "info");
  };

  const handleRemoveWish = (index: number) => {
    setWishes(wishes.filter((_, i) => i !== index));
    showToast("Wish removed", "info");
  };

  return (
    <div className="space-y-6">
      {/* Names Customization Box */}
      <div className="rounded-2xl border border-gold/20 bg-midnight/60 p-6 backdrop-blur-md space-y-4">
        <h3 className="font-serif text-lg font-bold text-ivory flex items-center gap-2">
          <Heart className="size-5 text-gold" /> Personalised Names
        </h3>
        <p className="text-xs text-ivory/60">
          Edit the brother & sister names displayed across all headers, letters, and footers.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-gold/80 mb-1">Brother Name (e.g. ANNA / BHAIYA)</label>
            <input
              type="text"
              value={brotherName}
              onChange={(e) => setBrotherName(e.target.value)}
              className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gold/80 mb-1">Sister Name (e.g. CHELLI / DIDI)</label>
            <input
              type="text"
              value={sisterName}
              onChange={(e) => setSisterName(e.target.value)}
              className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gold/80 mb-1">Sister Signature Name</label>
            <input
              type="text"
              value={sisterSignatureName}
              onChange={(e) => setSisterSignatureName(e.target.value)}
              className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold"
            />
          </div>
        </div>
      </div>

      {/* Handwritten Letter Box */}
      <div className="rounded-2xl border border-gold/20 bg-midnight/60 p-6 backdrop-blur-md space-y-4">
        <h3 className="font-serif text-lg font-bold text-ivory">Handwritten Letter</h3>
        <p className="text-xs text-ivory/60">Edit the emotional handwritten letter content.</p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gold/80 mb-1">Letter Title</label>
            <input
              type="text"
              value={letterTitle}
              onChange={(e) => setLetterTitle(e.target.value)}
              className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gold/80 mb-1">Letter Body Text</label>
            <textarea
              rows={5}
              value={letterBody}
              onChange={(e) => setLetterBody(e.target.value)}
              className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold font-serif leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gold/80 mb-1">Letter Signature</label>
            <input
              type="text"
              value={letterSignature}
              onChange={(e) => setLetterSignature(e.target.value)}
              className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold"
            />
          </div>
        </div>
      </div>

      {/* Wishes List Manager */}
      <div className="rounded-2xl border border-gold/20 bg-midnight/60 p-6 backdrop-blur-md space-y-4">
        <h3 className="font-serif text-lg font-bold text-ivory flex items-center gap-2">
          <Sparkles className="size-5 text-gold" /> Rakshabandhan Wishes
        </h3>

        {/* Add Wish Row */}
        <div className="flex gap-3">
          <input
            type="text"
            value={newWish}
            onChange={(e) => setNewWish(e.target.value)}
            placeholder="Type a new wish..."
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddWish())}
            className="flex-1 rounded-xl border border-gold/30 bg-black/50 px-4 py-2 text-xs text-ivory outline-none focus:border-gold"
          />
          <button
            type="button"
            onClick={handleAddWish}
            className="flex items-center gap-1 rounded-xl bg-gold px-4 py-2 text-xs font-semibold text-midnight hover:brightness-110"
          >
            <Plus className="size-4" /> Add Wish
          </button>
        </div>

        {/* Wishes List */}
        <div className="space-y-2">
          {wishes.map((w, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-ivory"
            >
              <span>{w}</span>
              <button
                onClick={() => handleRemoveWish(idx)}
                className="rounded-lg p-1 text-rose-400 hover:bg-rose-950 hover:text-rose-200"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button Bar */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold to-amber-600 px-6 py-3 text-xs font-semibold text-midnight shadow-lg shadow-gold/20 hover:brightness-110"
        >
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          <span>Save All Settings</span>
        </button>
      </div>
    </div>
  );
}
