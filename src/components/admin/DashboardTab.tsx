import {
  BookOpen,
  Sparkles,
  MessageSquareHeart,
  Image as ImageIcon,
  Plus,
  ArrowUpRight,
  Pencil,
  Trash2,
  Clock,
  Database,
  Cloud,
} from "lucide-react";
import { Story, Memory } from "@/lib/story";
import { AdminTab } from "./AdminSidebar";

interface DashboardTabProps {
  story: Story;
  setActiveTab: (tab: AdminTab) => void;
  onAddMemory: () => void;
  onEditMemory: (m: Memory) => void;
  onDeleteMemory: (m: Memory) => void;
  onAddResponse: () => void;
}

export function DashboardTab({
  story,
  setActiveTab,
  onAddMemory,
  onEditMemory,
  onDeleteMemory,
  onAddResponse,
}: DashboardTabProps) {
  const memoriesCount = story.memories ? story.memories.length : 0;
  const responsesCount = story.responses ? story.responses.length : 0;

  // Media count calculation
  const mediaCount = (story.memories || []).filter((m) => m.mediaUrl).length +
    (story.responses || []).filter((r) => r.mediaUrl).length +
    [story.usPhoto, story.supportPhoto, story.strengthPhoto, story.hugPhoto].filter(Boolean).length;

  const statCards = [
    {
      title: "Total Memories",
      value: memoriesCount,
      sub: "Our Journey cards",
      icon: BookOpen,
      color: "from-amber-500/20 to-gold/10 border-gold/30 text-gold",
      action: () => setActiveTab("journey"),
    },
    {
      title: "Never Forget",
      value: 2,
      sub: "Featured memories",
      icon: Sparkles,
      color: "from-purple-500/20 to-purple-500/10 border-purple-500/30 text-purple-300",
      action: () => setActiveTab("neverforget"),
    },
    {
      title: "Your Turn Responses",
      value: responsesCount,
      sub: "Brother replies",
      icon: MessageSquareHeart,
      color: "from-rose-500/20 to-rose-500/10 border-rose-500/30 text-rose-300",
      action: () => setActiveTab("yourturn"),
    },
    {
      title: "Uploaded Media",
      value: mediaCount,
      sub: "Cloudinary assets",
      icon: ImageIcon,
      color: "from-blue-500/20 to-blue-500/10 border-blue-500/30 text-blue-300",
      action: () => setActiveTab("medialibrary"),
    },
  ];

  const recentMemories = (story.memories || []).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              onClick={card.action}
              className={`group cursor-pointer rounded-2xl border bg-gradient-to-br ${card.color} p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider opacity-80">
                  {card.title}
                </span>
                <div className="rounded-xl bg-white/10 p-2.5 transition-transform group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="font-serif text-3xl font-bold text-ivory">{card.value}</span>
                <span className="text-xs text-ivory/60">{card.sub}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions & System Info */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 Cols: Quick Actions & Recent Items */}
        <div className="space-y-6 lg:col-span-2">
          {/* Quick Action Bar */}
          <div className="rounded-2xl border border-gold/20 bg-midnight/60 p-5 backdrop-blur-md">
            <h3 className="font-serif text-lg font-bold text-ivory mb-4">Quick Management</h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={onAddMemory}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold to-amber-600 px-4 py-2.5 text-xs font-semibold text-midnight shadow-md shadow-gold/20 hover:brightness-110 transition-all"
              >
                <Plus className="size-4" /> Add New Memory
              </button>

              <button
                onClick={onAddResponse}
                className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-2.5 text-xs font-semibold text-rose-200 hover:bg-rose-900/60 transition-all"
              >
                <Plus className="size-4" /> Add Brother Reply
              </button>

              <button
                onClick={() => setActiveTab("medialibrary")}
                className="flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-950/40 px-4 py-2.5 text-xs font-semibold text-blue-200 hover:bg-blue-900/60 transition-all"
              >
                <ImageIcon className="size-4" /> Open Media Library
              </button>
            </div>
          </div>

          {/* Recent Memories Table */}
          <div className="rounded-2xl border border-gold/20 bg-midnight/60 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-ivory">Recently Added Memories</h3>
                <p className="text-xs text-ivory/60">Manage your latest journey entries</p>
              </div>
              <button
                onClick={() => setActiveTab("journey")}
                className="flex items-center gap-1 text-xs font-medium text-gold hover:underline"
              >
                View All <ArrowUpRight className="size-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {recentMemories.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-3 hover:border-gold/30 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    {m.mediaUrl ? (
                      <img
                        src={m.mediaUrl}
                        alt={m.title}
                        className="size-12 rounded-lg object-cover border border-gold/30 shrink-0"
                      />
                    ) : (
                      <div className="flex size-12 items-center justify-center rounded-lg bg-gold/10 text-gold font-serif font-bold text-lg shrink-0">
                        {m.title.charAt(0)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h4 className="font-serif text-sm font-semibold text-ivory truncate">
                        {m.title}
                      </h4>
                      <p className="text-xs text-gold/80 font-sans truncate">{m.chapter}</p>
                      <p className="text-[11px] text-ivory/50 truncate max-w-md">
                        {m.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onEditMemory(m)}
                      className="rounded-lg border border-gold/30 bg-gold/10 p-2 text-gold hover:bg-gold hover:text-midnight transition-colors"
                      title="Edit Memory"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteMemory(m)}
                      className="rounded-lg border border-rose-500/30 bg-rose-950/40 p-2 text-rose-300 hover:bg-rose-600 hover:text-white transition-colors"
                      title="Delete Memory"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Realtime Status & Infrastructure */}
        <div className="space-y-6">
          {/* Cloud & Database Health Box */}
          <div className="rounded-2xl border border-gold/20 bg-midnight/60 p-5 backdrop-blur-md space-y-4">
            <h3 className="font-serif text-lg font-bold text-ivory flex items-center gap-2">
              <Database className="size-5 text-gold" /> System Status
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3 text-emerald-200">
                <div className="flex items-center gap-2.5">
                  <Database className="size-4 text-emerald-400" />
                  <div>
                    <p className="font-semibold">Firebase Realtime DB</p>
                    <p className="text-[10px] opacity-75">rakhi-5611f-default-rtdb</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                  CONNECTED
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-blue-500/30 bg-blue-950/30 p-3 text-blue-200">
                <div className="flex items-center gap-2.5">
                  <Cloud className="size-4 text-blue-400" />
                  <div>
                    <p className="font-semibold">Cloudinary Storage</p>
                    <p className="text-[10px] opacity-75">Cloud: o7ldnt8a | Preset: rakhi</p>
                  </div>
                </div>
                <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-bold text-blue-400">
                  ACTIVE
                </span>
              </div>
            </div>
          </div>

          {/* Sister & Brother Info Box */}
          <div className="rounded-2xl border border-gold/20 bg-midnight/60 p-5 backdrop-blur-md space-y-3">
            <h3 className="font-serif text-lg font-bold text-ivory">Current Customizations</h3>
            <div className="space-y-2 text-xs text-ivory/80">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-ivory/50">Brother Name:</span>
                <span className="font-bold text-gold">{story.brotherName}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-ivory/50">Sister Name:</span>
                <span className="font-bold text-gold">{story.sisterName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ivory/50">Sister Signature:</span>
                <span className="font-bold text-ivory">{story.sisterSignatureName}</span>
              </div>
            </div>
            <button
              onClick={() => setActiveTab("settings")}
              className="w-full mt-2 rounded-xl border border-gold/30 bg-gold/10 py-2 text-xs font-semibold text-gold hover:bg-gold hover:text-midnight transition-colors"
            >
              Edit Customizations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
