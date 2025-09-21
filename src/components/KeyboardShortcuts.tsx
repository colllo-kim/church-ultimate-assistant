import { useEffect } from "react";
import { ActiveModule } from "../App";
import { toast } from "sonner@2.0.3";

interface KeyboardShortcutsProps {
  onModuleChange: (module: ActiveModule) => void;
  onSearchOpen: () => void;
}

export function KeyboardShortcuts({ onModuleChange, onSearchOpen }: KeyboardShortcutsProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle shortcuts when not typing in inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      // Handle Cmd/Ctrl + K for search
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onSearchOpen();
        return;
      }

      // Handle Alt + number shortcuts for modules
      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        
        switch (e.key) {
          case "1":
            onModuleChange("dashboard");
            toast.success("Switched to Dashboard");
            break;
          case "2":
            onModuleChange("sermon");
            toast.success("Switched to Sermon Module");
            break;
          case "3":
            onModuleChange("worship");
            toast.success("Switched to Worship Module");
            break;
          case "4":
            onModuleChange("bible");
            toast.success("Switched to Bible Module");
            break;
          case "5":
            onModuleChange("notes");
            toast.success("Switched to Notes Module");
            break;
          case "6":
            onModuleChange("media");
            toast.success("Switched to Media Module");
            break;
          case "7":
            onModuleChange("admin");
            toast.success("Switched to Admin Module");
            break;
          case "8":
            onModuleChange("ultimate");
            toast.success("Switched to Ultimate Features");
            break;
        }
      }

      // Handle other shortcuts
      if (e.key === "?" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        showShortcutsHelp();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onModuleChange, onSearchOpen]);

  const showShortcutsHelp = () => {
    toast.info(
      <div className="space-y-2">
        <div className="font-medium">Keyboard Shortcuts</div>
        <div className="text-sm space-y-1">
          <div>⌘K - Open search</div>
          <div>Alt+1-8 - Switch modules</div>
          <div>? - Show this help</div>
        </div>
      </div>,
      { duration: 5000 }
    );
  };

  return null; // This component only handles keyboard events
}