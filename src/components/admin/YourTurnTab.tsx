import { useState } from "react";
import {
  Plus,
  MessageSquareHeart,
  Pencil,
  Trash2,
  Upload,
  X,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { BrotherResponse, uid } from "@/lib/story";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { showToast } from "./ToastNotification";

interface YourTurnTabProps {
  responses: BrotherResponse[];
  onAddResponse: (resp: BrotherResponse) => void;
  onUpdateResponse: (id: string, patch: Partial<BrotherResponse>) => void;
  onDeleteResponse: (id: string) => void;
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
}

export function YourTurnTab({
  responses,
  onAddResponse,
  onUpdateResponse,
  onDeleteResponse,
  modalOpen,
  setModalOpen,
}: YourTurnTabProps) {
  const [editingItem, setEditingItem] = useState<BrotherResponse | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BrotherResponse | null>(null);

  const [form, setForm] = useState<Partial<BrotherResponse>>({
    message: "",
    signature: "Your Brother",
    reaction: "❤️",
    date: "Today",
    mediaUrl: "",
    mediaType: "image",
  });

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setForm({
      message: "",
      signature: "Your Brother",
      reaction: "❤️",
      date: "Today",
      mediaUrl: "",
      mediaType: "image",
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: BrotherResponse) => {
    setEditingItem(item);
    setForm({
      id: item.id,
      message: item.message || "",
      signature: item.signature || "Your Brother",
      reaction: item.reaction || "❤️",
      date: item.date || "Today",
      mediaUrl: item.mediaUrl || "",
      mediaType: item.mediaType || "image",
    });
    setModalOpen(true);
  };

  const handleFileChange = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      setForm((f) => ({
        ...f,
        mediaUrl: url,
        mediaType: file.type.startsWith("video")
          ? "video"
          : file.type.startsWith("audio")
          ? "audio"
          : "image",
      }));
      showToast("Media uploaded to Cloudinary", "success");
    } catch (err) {
      showToast("Upload failed", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.message?.trim() && !form.mediaUrl) {
      showToast("Please enter a message or upload media", "info");
      return;
    }

    setSubmitting(true);
    try {
      if (editingItem && editingItem.id) {
        onUpdateResponse(editingItem.id, {
          message: form.message || "",
          signature: form.signature || "Your Brother",
          reaction: form.reaction || "❤️",
          date: form.date || "Today",
          mediaUrl: form.mediaUrl || editingItem.mediaUrl || "",
          mediaType: form.mediaType || editingItem.mediaType || "image",
        });
        showToast("Response updated successfully", "success");
      } else {
        const newResp: BrotherResponse = {
          id: uid(),
          message: form.message || "",
          signature: form.signature || "Your Brother",
          reaction: form.reaction || "❤️",
          date: form.date || "Today",
          mediaUrl: form.mediaUrl || "",
          mediaType: form.mediaType || "image",
        };
        onAddResponse(newResp);
        showToast("New response added successfully", "success");
      }
      setModalOpen(false);
      setEditingItem(null);
    } catch {
      showToast("Error saving response", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    onDeleteResponse(deleteTarget.id);
    showToast("Response deleted successfully", "success");
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="flex items-center justify-between rounded-2xl border border-gold/20 bg-midnight/60 p-4 backdrop-blur-md">
        <div>
          <h3 className="font-serif text-lg font-bold text-ivory">Brother Reply Entries</h3>
          <p className="text-xs text-ivory/60">
            Manage responses, voice notes, and reactions in 'Now It's Your Turn'
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold to-amber-600 px-4 py-2.5 text-xs font-semibold text-midnight shadow-md shadow-gold/20 hover:brightness-110"
        >
          <Plus className="size-4" /> Add Response
        </button>
      </div>

      {/* Responses List */}
      <div className="space-y-4">
        {responses.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-2xl border border-gold/20 bg-midnight/60 p-5 backdrop-blur-md sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="space-y-2 min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xl">{item.reaction || "❤️"}</span>
                <h4 className="font-serif text-base font-bold text-gold">{item.signature}</h4>
                <span className="text-xs text-ivory/50">({item.date || "Today"})</span>
              </div>
              <p className="text-sm text-ivory/90 font-serif italic">"{item.message}"</p>

              {item.mediaUrl && (
                <div className="mt-3 max-h-48 max-w-sm overflow-hidden rounded-xl border border-gold/30 bg-black/40">
                  {item.mediaType === "video" ? (
                    <video src={item.mediaUrl} controls className="max-h-44 w-full object-cover" />
                  ) : item.mediaType === "audio" ? (
                    <audio src={item.mediaUrl} controls className="w-full p-2" />
                  ) : (
                    <img src={item.mediaUrl} alt="" className="max-h-44 w-full object-cover" />
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleOpenEdit(item)}
                className="flex items-center gap-1.5 rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-xs font-semibold text-gold hover:bg-gold hover:text-midnight"
              >
                <Pencil className="size-3.5" /> Edit
              </button>
              <button
                onClick={() => setDeleteTarget(item)}
                className="flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-950/40 px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-600 hover:text-white"
              >
                <Trash2 className="size-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Response Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-2xl border border-gold/30 bg-midnight p-6 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-gold/20 pb-3">
              <h3 className="font-serif text-xl font-bold text-ivory">
                {editingItem ? "Edit Response" : "Add Response"}
              </h3>
              <button
                onClick={() => {
                  setModalOpen(false);
                  setEditingItem(null);
                }}
                className="rounded-lg p-1.5 text-ivory/60 hover:bg-white/10"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gold/80 mb-1">Message</label>
                <textarea
                  rows={3}
                  value={form.message || ""}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Thank you for being the best sister..."
                  className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gold/80 mb-1">Signature</label>
                  <input
                    type="text"
                    value={form.signature || ""}
                    onChange={(e) => setForm({ ...form, signature: e.target.value })}
                    placeholder="Your Brother"
                    className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2 text-xs text-ivory outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gold/80 mb-1">Reaction Emoji</label>
                  <input
                    type="text"
                    value={form.reaction || "❤️"}
                    onChange={(e) => setForm({ ...form, reaction: e.target.value })}
                    placeholder="❤️"
                    className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2 text-xs text-ivory outline-none focus:border-gold"
                  />
                </div>
              </div>

              {/* Media Upload */}
              <div>
                <label className="block text-xs font-medium text-gold/80 mb-1">Media (Photo / Video / Audio)</label>
                {form.mediaUrl && (
                  <div className="relative mb-3 max-h-40 overflow-hidden rounded-xl border border-gold/30 bg-black/40 p-2">
                    {form.mediaType === "video" ? (
                      <video src={form.mediaUrl} controls className="max-h-36 w-full object-contain" />
                    ) : form.mediaType === "audio" ? (
                      <audio src={form.mediaUrl} controls className="w-full" />
                    ) : (
                      <img src={form.mediaUrl} alt="" className="max-h-36 w-full object-contain" />
                    )}
                  </div>
                )}

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-gold/40 bg-gold/5 px-4 py-3 text-xs font-medium text-gold hover:bg-gold/15">
                  {uploading ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Uploading to Cloudinary...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="size-4" />
                      <span>{form.mediaUrl ? "Replace Media" : "Upload Image / Video / Audio to Cloudinary"}</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*,video/*,audio/*"
                    disabled={uploading}
                    onChange={(e) => handleFileChange(e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gold/20">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-white/10 px-4 py-2 text-xs text-ivory/70"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading || submitting}
                  className="rounded-xl bg-gradient-to-r from-gold to-amber-600 px-5 py-2 text-xs font-semibold text-midnight"
                >
                  {submitting ? "Saving..." : editingItem ? "Save Changes" : "Add Response"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-2xl border border-rose-500/40 bg-midnight p-6 space-y-4">
            <h3 className="font-serif text-lg font-bold text-rose-200">Delete Response</h3>
            <p className="text-xs text-ivory/80">
              Are you sure you want to delete this response? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs text-ivory/70"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
