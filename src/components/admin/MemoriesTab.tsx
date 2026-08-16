import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Pencil,
  Trash2,
  ChevronUp,
  ChevronDown,
  Upload,
  Image as ImageIcon,
  X,
  Loader2,
} from "lucide-react";
import { Memory, CHAPTERS, uid } from "@/lib/story";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { showToast } from "./ToastNotification";

interface MemoriesTabProps {
  memories: Memory[];
  onAddMemory: (memory: Memory) => void;
  onUpdateMemory: (id: string, patch: Partial<Memory>) => void;
  onDeleteMemory: (id: string) => void;
  onReorderMemories: (newMemories: Memory[]) => void;
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
  editingMemory: Memory | null;
  setEditingMemory: (m: Memory | null) => void;
}

const DEFAULT_CHAPTER = CHAPTERS[0] || "Chapter 01 — When We Were Little";

export function MemoriesTab({
  memories,
  onAddMemory,
  onUpdateMemory,
  onDeleteMemory,
  onReorderMemories,
  modalOpen,
  setModalOpen,
  editingMemory,
  setEditingMemory,
}: MemoriesTabProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChapter, setSelectedChapter] = useState<string>("ALL");
  const [deleteTarget, setDeleteTarget] = useState<Memory | null>(null);

  // Form State
  const [form, setForm] = useState<{
    id?: string;
    title: string;
    date: string;
    chapter: string;
    description: string;
    mediaUrl: string;
    mediaType: "image" | "video";
  }>({
    title: "",
    date: "",
    chapter: DEFAULT_CHAPTER,
    description: "",
    mediaUrl: "",
    mediaType: "image",
  });

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Open Add Modal
  const handleOpenAdd = () => {
    setEditingMemory(null);
    setForm({
      title: "",
      date: "",
      chapter: DEFAULT_CHAPTER,
      description: "",
      mediaUrl: "",
      mediaType: "image",
    });
    setModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEdit = (m: Memory) => {
    setEditingMemory(m);
    setForm({
      id: m.id,
      title: m.title || "",
      date: m.date || "",
      chapter: m.chapter || DEFAULT_CHAPTER,
      description: m.description || "",
      mediaUrl: m.mediaUrl || "",
      mediaType: m.mediaType || "image",
    });
    setModalOpen(true);
  };

  // Image File Select -> Cloudinary Upload
  const handleFileChange = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      setForm((f) => ({
        ...f,
        mediaUrl: url,
        mediaType: file.type.startsWith("video") ? "video" : "image",
      }));
      showToast("Media uploaded to Cloudinary successfully", "success");
    } catch (err) {
      showToast("Could not upload media. Try again.", "error");
    } finally {
      setUploading(false);
    }
  };

  // Form Submit (Save / Edit)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast("Please provide a memory title", "info");
      return;
    }

    setSubmitting(true);
    try {
      if (editingMemory && editingMemory.id) {
        // Edit existing memory — preserve existing image if no new one selected
        onUpdateMemory(editingMemory.id, {
          title: form.title,
          date: form.date || "",
          chapter: form.chapter || DEFAULT_CHAPTER,
          description: form.description || "",
          mediaUrl: form.mediaUrl || editingMemory.mediaUrl || "",
          mediaType: form.mediaType || editingMemory.mediaType || "image",
        });
        showToast("Memory updated successfully", "success");
      } else {
        // Add new memory
        const newMemory: Memory = {
          id: uid(),
          title: form.title,
          date: form.date || "",
          chapter: form.chapter || DEFAULT_CHAPTER,
          description: form.description || "",
          mediaUrl: form.mediaUrl || "",
          mediaType: form.mediaType || "image",
        };
        onAddMemory(newMemory);
        showToast("New memory added successfully", "success");
      }
      setModalOpen(false);
      setEditingMemory(null);
    } catch (err) {
      showToast("Failed to save memory to Firebase", "error");
    } finally {
      setSubmitting(false);
    }
  };

  // Confirm Delete
  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    onDeleteMemory(deleteTarget.id);
    showToast(`Memory '${deleteTarget.title}' deleted successfully`, "success");
    setDeleteTarget(null);
  };

  // Move Item Up / Down
  const handleMove = (index: number, direction: "up" | "down") => {
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= memories.length) return;
    const items = [...memories];
    const itemToMove = items[index];
    if (!itemToMove) return;
    items.splice(index, 1);
    items.splice(newIndex, 0, itemToMove);
    onReorderMemories(items);
    showToast("Memory reordered successfully", "info");
  };

  // Filter memories
  const filteredMemories = memories.filter((m) => {
    const matchesSearch =
      m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.date.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesChapter = selectedChapter === "ALL" || m.chapter === selectedChapter;
    return matchesSearch && matchesChapter;
  });

  return (
    <div className="space-y-6">
      {/* Search & Filter Header Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-gold/20 bg-midnight/60 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ivory/50" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search memories by title, description, or date..."
              className="w-full rounded-xl border border-gold/20 bg-black/40 pl-10 pr-4 py-2.5 text-xs text-ivory placeholder-ivory/40 outline-none focus:border-gold focus:ring-1 focus:ring-gold/50"
            />
          </div>

          {/* Chapter Filter */}
          <div className="flex items-center gap-2">
            <Filter className="size-4 text-gold/70 shrink-0" />
            <select
              value={selectedChapter}
              onChange={(e) => setSelectedChapter(e.target.value)}
              className="rounded-xl border border-gold/20 bg-black/40 px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold"
            >
              <option value="ALL">All Chapters ({memories.length})</option>
              {CHAPTERS.map((ch) => (
                <option key={ch} value={ch}>
                  {ch}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Add Memory Button */}
        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold to-amber-600 px-4 py-2.5 text-xs font-semibold text-midnight shadow-md shadow-gold/20 hover:brightness-110 transition-all shrink-0"
        >
          <Plus className="size-4" /> Add Memory
        </button>
      </div>

      {/* Memory Cards Grid / Table */}
      {filteredMemories.length === 0 ? (
        <div className="rounded-2xl border border-gold/15 bg-midnight/40 p-12 text-center">
          <ImageIcon className="mx-auto size-12 text-gold/30 mb-3" />
          <h3 className="font-serif text-lg font-bold text-ivory">No Memories Found</h3>
          <p className="text-xs text-ivory/60 mt-1 max-w-sm mx-auto">
            {searchTerm || selectedChapter !== "ALL"
              ? "Try adjusting your search query or chapter filter."
              : "Click 'Add Memory' above to create your first memory entry."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredMemories.map((m, index) => (
            <div
              key={m.id}
              className="group flex flex-col gap-4 rounded-2xl border border-gold/20 bg-midnight/60 p-4 backdrop-blur-md transition-all hover:border-gold/40 hover:bg-midnight/80 sm:flex-row sm:items-center sm:justify-between"
            >
              {/* Left Info with Image Preview */}
              <div className="flex items-start gap-4 overflow-hidden">
                {/* Media Thumbnail */}
                {m.mediaUrl ? (
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-gold/30 bg-black/40">
                    {m.mediaType === "video" ? (
                      <video src={m.mediaUrl} className="size-full object-cover" />
                    ) : (
                      <img src={m.mediaUrl} alt={m.title} className="size-full object-cover" />
                    )}
                  </div>
                ) : (
                  <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold font-serif font-bold text-2xl border border-gold/30">
                    {m.title.charAt(0)}
                  </div>
                )}

                {/* Details */}
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif text-base font-bold text-ivory truncate">{m.title}</h4>
                    {m.date && (
                      <span className="rounded-full bg-gold/10 border border-gold/30 px-2 py-0.5 text-[10px] text-gold font-sans font-medium">
                        {m.date}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gold/80 font-medium">{m.chapter}</p>
                  <p className="text-xs text-ivory/70 line-clamp-2">{m.description}</p>
                </div>
              </div>

              {/* Right Action Controls */}
              <div className="flex items-center justify-end gap-2 border-t border-white/10 pt-3 sm:border-t-0 sm:pt-0 shrink-0">
                {/* Move Up / Move Down Buttons */}
                <button
                  disabled={index === 0}
                  onClick={() => handleMove(index, "up")}
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-ivory/60 hover:border-gold/40 hover:text-gold disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  title="Move Memory Up"
                >
                  <ChevronUp className="size-4" />
                </button>
                <button
                  disabled={index === memories.length - 1}
                  onClick={() => handleMove(index, "down")}
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-ivory/60 hover:border-gold/40 hover:text-gold disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  title="Move Memory Down"
                >
                  <ChevronDown className="size-4" />
                </button>

                {/* Edit Button */}
                <button
                  onClick={() => handleOpenEdit(m)}
                  className="flex items-center gap-1.5 rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-xs font-semibold text-gold hover:bg-gold hover:text-midnight transition-all"
                >
                  <Pencil className="size-3.5" /> Edit
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => setDeleteTarget(m)}
                  className="flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-950/40 px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-600 hover:text-white transition-all"
                >
                  <Trash2 className="size-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Memory Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-xl rounded-2xl border border-gold/30 bg-midnight p-6 shadow-2xl space-y-5 my-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gold/20 pb-4">
              <h3 className="font-serif text-xl font-bold text-ivory">
                {editingMemory ? "Edit Memory" : "Add New Memory"}
              </h3>
              <button
                onClick={() => {
                  setModalOpen(false);
                  setEditingMemory(null);
                }}
                className="rounded-lg p-1.5 text-ivory/60 hover:bg-white/10 hover:text-ivory"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-medium text-gold/80 mb-1">Memory Title *</label>
                <input
                  type="text"
                  required
                  value={form.title || ""}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. A Gift From Family, Our Funniest Day..."
                  className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold focus:ring-1 focus:ring-gold/50"
                />
              </div>

              {/* Chapter & Date Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-gold/80 mb-1">Chapter</label>
                  <select
                    value={form.chapter || DEFAULT_CHAPTER}
                    onChange={(e) => setForm({ ...form, chapter: e.target.value })}
                    className="w-full rounded-xl border border-gold/30 bg-black/50 px-3 py-2.5 text-sm text-ivory outline-none focus:border-gold"
                  >
                    {CHAPTERS.map((ch) => (
                      <option key={ch} value={ch}>
                        {ch}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gold/80 mb-1">Date (Optional)</label>
                  <input
                    type="text"
                    value={form.date || ""}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    placeholder="e.g. 2024-08-15 or Childhood"
                    className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold focus:ring-1 focus:ring-gold/50"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-gold/80 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={form.description || ""}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Write the special memory details here..."
                  className="w-full rounded-xl border border-gold/30 bg-black/50 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold focus:ring-1 focus:ring-gold/50"
                />
              </div>

              {/* Image / Media Upload Section */}
              <div>
                <label className="block text-xs font-medium text-gold/80 mb-1.5">
                  Memory Image (Cloudinary Upload)
                </label>

                {/* Current Image Preview */}
                {form.mediaUrl && (
                  <div className="relative mb-3 max-h-48 overflow-hidden rounded-xl border border-gold/30 bg-black/40 p-2">
                    {form.mediaType === "video" ? (
                      <video src={form.mediaUrl} controls className="max-h-44 w-full object-contain" />
                    ) : (
                      <img src={form.mediaUrl} alt="Preview" className="max-h-44 w-full object-contain" />
                    )}
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, mediaUrl: "" })}
                      className="absolute right-3 top-3 rounded-full bg-rose-600 p-1 text-white shadow-md hover:bg-rose-700"
                      title="Remove image"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                )}

                {/* Upload Input Button */}
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-gold/40 bg-gold/5 px-4 py-3 text-xs font-medium text-gold hover:bg-gold/15 transition-colors">
                  {uploading ? (
                    <>
                      <Loader2 className="size-4 animate-spin text-gold" />
                      <span>Uploading to Cloudinary...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="size-4" />
                      <span>{form.mediaUrl ? "Replace Image (Upload to Cloudinary)" : "Choose Image (Upload to Cloudinary)"}</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*,video/*"
                    disabled={uploading}
                    onChange={(e) => handleFileChange(e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gold/20">
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setEditingMemory(null);
                  }}
                  className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-ivory/70 hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading || submitting}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold to-amber-600 px-5 py-2.5 text-xs font-semibold text-midnight shadow-md shadow-gold/20 hover:brightness-110 disabled:opacity-50"
                >
                  {submitting && <Loader2 className="size-4 animate-spin" />}
                  <span>{editingMemory ? "Save Changes" : "Create Memory"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-2xl border border-rose-500/40 bg-midnight p-6 shadow-2xl space-y-4">
            <h3 className="font-serif text-lg font-bold text-rose-200">Delete Memory</h3>
            <p className="text-xs text-ivory/80">
              Are you sure you want to delete <strong className="text-gold">"{deleteTarget.title}"</strong>? This will remove the record from Firebase Realtime Database.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-ivory/70 hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-rose-700"
              >
                Yes, Delete Memory
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
