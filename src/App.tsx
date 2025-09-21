import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { SermonModule } from "./components/SermonModule";
import { WorshipModule } from "./components/WorshipModule";
import { BibleModule } from "./components/BibleModule";
import { NotesModule } from "./components/NotesModule";
import { MediaModule } from "./components/MediaModule";
import { AdminModule } from "./components/AdminModule";
import { UltimateModule } from "./components/UltimateModule";
import { Dashboard } from "./components/Dashboard";
import { GlobalSearch } from "./components/GlobalSearch";
import { KeyboardShortcuts } from "./components/KeyboardShortcuts";
import { FloatingActionButton } from "./components/FloatingActionButton";
import { HelpSystem } from "./components/HelpSystem";
import { Toaster } from "./components/ui/sonner";

export type ActiveModule = 
  | "dashboard"
  | "sermon" 
  | "worship" 
  | "bible" 
  | "notes" 
  | "media" 
  | "admin" 
  | "ultimate";

export default function App() {
  const [activeModule, setActiveModule] = useState<ActiveModule>("dashboard");
  const [searchOpen, setSearchOpen] = useState(false);

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":
        return <Dashboard onModuleSelect={setActiveModule} />;
      case "sermon":
        return <SermonModule />;
      case "worship":
        return <WorshipModule />;
      case "bible":
        return <BibleModule />;
      case "notes":
        return <NotesModule />;
      case "media":
        return <MediaModule />;
      case "admin":
        return <AdminModule />;
      case "ultimate":
        return <UltimateModule />;
      default:
        return <Dashboard onModuleSelect={setActiveModule} />;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar 
        activeModule={activeModule} 
        onModuleChange={setActiveModule}
        onSearchOpen={() => setSearchOpen(true)}
      />
      <main className="flex-1 overflow-auto relative">
        {renderModule()}
        
        {/* Floating Elements */}
        <FloatingActionButton onModuleSelect={setActiveModule} />
        
        {/* Help Button in Top Right */}
        <div className="absolute top-4 right-4 z-40">
          <HelpSystem />
        </div>
      </main>
      
      {/* Global Components */}
      <GlobalSearch 
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onModuleSelect={setActiveModule}
      />
      <KeyboardShortcuts 
        onModuleChange={setActiveModule}
        onSearchOpen={() => setSearchOpen(true)}
      />
      <Toaster position="top-right" />
    </div>
  );
}