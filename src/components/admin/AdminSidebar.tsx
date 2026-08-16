import {
  LayoutDashboard,
  BookOpen,
  Sparkles,
  MessageSquareHeart,
  Image as ImageIcon,
  Settings,
  LogOut,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type AdminTab = "dashboard" | "journey" | "neverforget" | "yourturn" | "medialibrary" | "settings";

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  onLogout: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  memoriesCount: number;
  responsesCount: number;
}

export function AdminSidebar({
  activeTab,
  setActiveTab,
  onLogout,
  mobileOpen,
  setMobileOpen,
  memoriesCount,
  responsesCount,
}: AdminSidebarProps) {
  const menuItems: { id: AdminTab; label: string; icon: any; badge?: number | string }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "journey", label: "Our Journey", icon: BookOpen, badge: memoriesCount },
    { id: "neverforget", label: "Never Forget", icon: Sparkles, badge: 2 },
    { id: "yourturn", label: "Now It's Your Turn", icon: MessageSquareHeart, badge: responsesCount },
    { id: "medialibrary", label: "Media Library", icon: ImageIcon },
    { id: "settings", label: "Content Settings", icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-50 flex w-72 flex-col border-r border-gold/20 bg-midnight/95 p-5 backdrop-blur-xl transition-transform duration-300 md:static md:translate-x-0 md:bg-midnight/60",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header Logo */}
        <div className="flex items-center gap-3 px-2 py-3 border-b border-gold/15 mb-6">
          <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold to-amber-600 text-midnight shadow-md shadow-gold/20 font-serif font-bold text-xl">
            R
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold text-ivory tracking-wide">Rakhi CMS</h1>
            <p className="text-xs text-gold/70 font-sans">Admin Control Center</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto pr-1">
          <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-ivory/40">
            Management
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileOpen(false);
                }}
                className={cn(
                  "group flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-gold/25 to-gold/10 text-gold border border-gold/30 shadow-lg shadow-gold/5"
                    : "text-ivory/70 hover:bg-white/5 hover:text-ivory"
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon className={cn("size-5 transition-transform group-hover:scale-110", isActive ? "text-gold" : "text-ivory/50")} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-semibold",
                      isActive ? "bg-gold text-midnight" : "bg-white/10 text-ivory/70"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* External Website Link & Logout */}
        <div className="mt-auto pt-4 border-t border-gold/15 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl border border-gold/20 bg-gold/5 px-3.5 py-2.5 text-xs font-medium text-gold hover:bg-gold/15 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="size-4" /> View Public Site
            </span>
            <ChevronRight className="size-3.5" />
          </a>

          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium text-rose-300/80 hover:bg-rose-950/40 hover:text-rose-200 transition-colors"
          >
            <LogOut className="size-4" />
            <span>Sign Out Admin</span>
          </button>
        </div>
      </aside>
    </>
  );
}
