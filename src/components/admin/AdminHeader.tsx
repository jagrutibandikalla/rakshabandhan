import { Menu, Plus, RefreshCw, Radio } from "lucide-react";
import { AdminTab } from "./AdminSidebar";

interface AdminHeaderProps {
  activeTab: AdminTab;
  setMobileOpen: (open: boolean) => void;
  onQuickAdd: () => void;
}

const TAB_TITLES: Record<AdminTab, { title: string; subtitle: string }> = {
  dashboard: {
    title: "Dashboard Overview",
    subtitle: "Real-time statistics & quick content management",
  },
  journey: {
    title: "Our Journey / Memories",
    subtitle: "Add, edit, delete, and reorder memory cards displayed on the website",
  },
  neverforget: {
    title: "Memories I Never Want to Forget",
    subtitle: "Manage special memory cards & featured photos",
  },
  yourturn: {
    title: "Now It's Your Turn",
    subtitle: "Manage brother responses, media messages, and reactions",
  },
  medialibrary: {
    title: "Media Library",
    subtitle: "Cloudinary image & media manager with direct upload",
  },
  settings: {
    title: "Content & Name Settings",
    subtitle: "Edit customized names, handwritten letter, and wishes",
  },
};

export function AdminHeader({
  activeTab,
  setMobileOpen,
  onQuickAdd,
}: AdminHeaderProps) {
  const current = TAB_TITLES[activeTab] || TAB_TITLES.dashboard;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gold/15 bg-midnight/90 px-4 py-3.5 backdrop-blur-md md:px-8">
      {/* Left Title & Mobile Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-xl border border-gold/20 bg-white/5 p-2 text-ivory md:hidden hover:bg-white/10"
        >
          <Menu className="size-5" />
        </button>
        <div>
          <h2 className="font-serif text-lg font-bold text-ivory md:text-xl">{current.title}</h2>
          <p className="hidden text-xs text-ivory/60 md:block">{current.subtitle}</p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Live Status Badge */}
        <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500"></span>
          </span>
          <span className="hidden sm:inline">Firebase RTDB</span> Live
        </div>

        {/* Quick Add Button */}
        <button
          onClick={onQuickAdd}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-gold to-amber-600 px-3.5 py-2 text-xs font-semibold text-midnight shadow-md shadow-gold/20 hover:brightness-110 transition-all"
        >
          <Plus className="size-4" />
          <span className="hidden sm:inline">Add Memory</span>
        </button>
      </div>
    </header>
  );
}
