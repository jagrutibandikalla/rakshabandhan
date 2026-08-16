import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  useStory,
  updateStory,
  addMemory,
  updateMemory,
  deleteMemory,
  reorderMemories,
  addResponse,
  updateResponseItem,
  deleteResponseItem,
  Memory,
  BrotherResponse,
  Story,
} from "@/lib/story";
import { useAdminAuth } from "@/components/admin/AdminAuth";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminSidebar, AdminTab } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { DashboardTab } from "@/components/admin/DashboardTab";
import { MemoriesTab } from "@/components/admin/MemoriesTab";
import { NeverForgetTab } from "@/components/admin/NeverForgetTab";
import { YourTurnTab } from "@/components/admin/YourTurnTab";
import { MediaLibraryTab } from "@/components/admin/MediaLibraryTab";
import { SettingsTab } from "@/components/admin/SettingsTab";
import { ToastContainer } from "@/components/admin/ToastNotification";

const title = "CMS Admin Panel — Rakhi Website Control Center";
const description = "Manage memories, content, photos, and responses for the Rakhi website.";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const story = useStory();
  const { isAuthenticated, loading, login, logout } = useAdminAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Modals state passed from Header / Quick Actions
  const [memoryModalOpen, setMemoryModalOpen] = useState(false);
  const [editingMemory, setEditingMemory] = useState<Memory | null>(null);

  const [responseModalOpen, setResponseModalOpen] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-midnight text-ivory">
        <div className="size-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  // Render Login Card if unauthenticated
  if (!isAuthenticated) {
    return <AdminLogin onLogin={login} />;
  }

  const memoriesCount = story.memories ? story.memories.length : 0;
  const responsesCount = story.responses ? story.responses.length : 0;

  // Handlers
  const handleAddMemory = (m: Memory) => {
    addMemory(m);
  };

  const handleUpdateMemory = (id: string, patch: Partial<Memory>) => {
    updateMemory(id, patch);
  };

  const handleDeleteMemory = (id: string) => {
    deleteMemory(id);
  };

  const handleReorderMemories = (newMemories: Memory[]) => {
    reorderMemories(newMemories);
  };

  const handleAddResponse = (resp: BrotherResponse) => {
    addResponse(resp);
  };

  const handleUpdateResponse = (id: string, patch: Partial<BrotherResponse>) => {
    updateResponseItem(id, patch);
  };

  const handleDeleteResponse = (id: string) => {
    deleteResponseItem(id);
  };

  const handleUpdateStoryPatch = (patch: Partial<Story>) => {
    updateStory(patch);
  };

  const handleQuickAdd = () => {
    setActiveTab("journey");
    setEditingMemory(null);
    setMemoryModalOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-midnight font-sans text-ivory selection:bg-gold selection:text-midnight">
      {/* Sidebar Navigation */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={logout}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        memoriesCount={memoriesCount}
        responsesCount={responsesCount}
      />

      {/* Main Admin Area */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <AdminHeader
          activeTab={activeTab}
          setMobileOpen={setMobileOpen}
          onQuickAdd={handleQuickAdd}
        />

        {/* Tab Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="mx-auto max-w-7xl">
            {activeTab === "dashboard" && (
              <DashboardTab
                story={story}
                setActiveTab={setActiveTab}
                onAddMemory={handleQuickAdd}
                onEditMemory={(m) => {
                  setActiveTab("journey");
                  setEditingMemory(m);
                  setMemoryModalOpen(true);
                }}
                onDeleteMemory={(m) => {
                  deleteMemory(m.id);
                }}
                onAddResponse={() => {
                  setActiveTab("yourturn");
                  setResponseModalOpen(true);
                }}
              />
            )}

            {activeTab === "journey" && (
              <MemoriesTab
                memories={story.memories || []}
                onAddMemory={handleAddMemory}
                onUpdateMemory={handleUpdateMemory}
                onDeleteMemory={handleDeleteMemory}
                onReorderMemories={handleReorderMemories}
                modalOpen={memoryModalOpen}
                setModalOpen={setMemoryModalOpen}
                editingMemory={editingMemory}
                setEditingMemory={setEditingMemory}
              />
            )}

            {activeTab === "neverforget" && (
              <NeverForgetTab story={story} onUpdateStory={handleUpdateStoryPatch} />
            )}

            {activeTab === "yourturn" && (
              <YourTurnTab
                responses={story.responses || []}
                onAddResponse={handleAddResponse}
                onUpdateResponse={handleUpdateResponse}
                onDeleteResponse={handleDeleteResponse}
                modalOpen={responseModalOpen}
                setModalOpen={setResponseModalOpen}
              />
            )}

            {activeTab === "medialibrary" && <MediaLibraryTab story={story} />}

            {activeTab === "settings" && (
              <SettingsTab story={story} onUpdateStory={handleUpdateStoryPatch} />
            )}
          </div>
        </main>
      </div>

      {/* Global Toast Notifications */}
      <ToastContainer />
    </div>
  );
}
