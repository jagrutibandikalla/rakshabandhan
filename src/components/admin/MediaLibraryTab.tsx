import { useState } from "react";
import {
  Image as ImageIcon,
  Upload,
  Copy,
  Check,
  ExternalLink,
  Loader2,
  Trash2,
} from "lucide-react";
import { Story } from "@/lib/story";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { showToast } from "./ToastNotification";

interface MediaLibraryTabProps {
  story: Story;
}

type MediaItem = {
  id: string;
  url: string;
  name: string;
  usedIn: string;
  type: "image" | "video" | "audio";
};

export function MediaLibraryTab({ story }: MediaLibraryTabProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [customMedia, setCustomMedia] = useState<MediaItem[]>([]);

  // Collect all media items from memories and section photos
  const mediaList: MediaItem[] = [];

  if (story.usPhoto) {
    mediaList.push({ id: "usPhoto", url: story.usPhoto, name: "US Photo", usedIn: "Hero Section", type: "image" });
  }
  if (story.supportPhoto) {
    mediaList.push({ id: "supportPhoto", url: story.supportPhoto, name: "Support Photo", usedIn: "Being Siblings Section", type: "image" });
  }
  if (story.strengthPhoto) {
    mediaList.push({ id: "strengthPhoto", url: story.strengthPhoto, name: "Strength Photo", usedIn: "Hard Times Section", type: "image" });
  }
  if (story.hugPhoto) {
    mediaList.push({ id: "hugPhoto", url: story.hugPhoto, name: "Hug Photo", usedIn: "Finale Hug Section", type: "image" });
  }

  (story.memories || []).forEach((m) => {
    if (m.mediaUrl) {
      mediaList.push({
        id: `mem-${m.id}`,
        url: m.mediaUrl,
        name: m.title,
        usedIn: `Memory: ${m.chapter}`,
        type: m.mediaType || "image",
      });
    }
  });

  (story.responses || []).forEach((r) => {
    if (r.mediaUrl) {
      mediaList.push({
        id: `resp-${r.id}`,
        url: r.mediaUrl,
        name: `Response by ${r.signature}`,
        usedIn: "Now It's Your Turn",
        type: r.mediaType || "image",
      });
    }
  });

  const allMedia = [...mediaList, ...customMedia];

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    showToast("Cloudinary URL copied to clipboard", "info");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDirectUpload = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      const newMedia: MediaItem = {
        id: `custom-${Date.now()}`,
        url,
        name: file.name,
        usedIn: "Direct Cloudinary Upload",
        type: file.type.startsWith("video") ? "video" : file.type.startsWith("audio") ? "audio" : "image",
      };
      setCustomMedia([newMedia, ...customMedia]);
      showToast("Uploaded new media directly to Cloudinary", "success");
    } catch (err) {
      showToast("Failed to upload media to Cloudinary", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Header Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-gold/20 bg-midnight/60 p-5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-serif text-lg font-bold text-ivory">Cloudinary Media Assets ({allMedia.length})</h3>
          <p className="text-xs text-ivory/60">
            View and manage all images and media assets uploaded to Cloudinary
          </p>
        </div>

        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold to-amber-600 px-4 py-2.5 text-xs font-semibold text-midnight shadow-md shadow-gold/20 hover:brightness-110 shrink-0">
          {uploading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Uploading to Cloudinary...</span>
            </>
          ) : (
            <>
              <Upload className="size-4" />
              <span>Upload New Media to Cloudinary</span>
            </>
          )}
          <input
            type="file"
            accept="image/*,video/*,audio/*"
            disabled={uploading}
            onChange={(e) => handleDirectUpload(e.target.files?.[0])}
            className="hidden"
          />
        </label>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {allMedia.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col justify-between rounded-2xl border border-gold/20 bg-midnight/60 p-3.5 backdrop-blur-md hover:border-gold/40 hover:bg-midnight/80 transition-all"
          >
            {/* Preview Box */}
            <div className="relative h-44 w-full overflow-hidden rounded-xl border border-gold/20 bg-black/50 flex items-center justify-center">
              {item.type === "video" ? (
                <video src={item.url} controls className="size-full object-contain" />
              ) : item.type === "audio" ? (
                <audio src={item.url} controls className="w-full p-2" />
              ) : (
                <img src={item.url} alt={item.name} className="size-full object-contain" />
              )}
            </div>

            {/* Info & Copy Bar */}
            <div className="mt-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h4 className="font-serif text-sm font-semibold text-ivory truncate">{item.name}</h4>
                  <p className="text-[11px] text-gold/80 truncate">{item.usedIn}</p>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg p-1.5 text-ivory/50 hover:bg-white/10 hover:text-ivory"
                  title="Open URL"
                >
                  <ExternalLink className="size-3.5" />
                </a>
              </div>

              {/* Copy URL Button */}
              <button
                onClick={() => handleCopyUrl(item.url, item.id)}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-gold/30 bg-gold/10 py-1.5 text-xs font-semibold text-gold hover:bg-gold hover:text-midnight transition-all"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="size-3.5 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    <span>Copy Cloudinary URL</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
