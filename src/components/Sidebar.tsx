import { 
  Home, 
  BookOpen, 
  Music, 
  Book, 
  FileText, 
  Camera, 
  Settings, 
  Sparkles,
  Church,
  Search,
  Bell
} from "lucide-react";
import { ActiveModule } from "../App";
import { Button } from "./ui/button";
import { cn } from "./ui/utils";
import { ThemeToggle } from "./ThemeToggle";
import { NotificationCenter } from "./NotificationCenter";

interface SidebarProps {
  activeModule: ActiveModule;
  onModuleChange: (module: ActiveModule) => void;
  onSearchOpen: () => void;
}

const navigationItems = [
  { id: "dashboard" as ActiveModule, label: "Dashboard", icon: Home },
  { id: "sermon" as ActiveModule, label: "Sermon Tools", icon: BookOpen },
  { id: "worship" as ActiveModule, label: "Worship & Music", icon: Music },
  { id: "bible" as ActiveModule, label: "Bible Study", icon: Book },
  { id: "notes" as ActiveModule, label: "Notes & Content", icon: FileText },
  { id: "media" as ActiveModule, label: "Media & Engagement", icon: Camera },
  { id: "admin" as ActiveModule, label: "Administration", icon: Settings },
  { id: "ultimate" as ActiveModule, label: "Ultimate Features", icon: Sparkles },
];

export function Sidebar({ activeModule, onModuleChange, onSearchOpen }: SidebarProps) {
  return (
    <div className="w-64 bg-card border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Church className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Church AI Assistant</h1>
              <p className="text-sm text-muted-foreground">Ultimate Edition</p>
            </div>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onSearchOpen}
            className="flex-1 justify-start gap-2 text-muted-foreground"
          >
            <Search className="w-4 h-4" />
            Search...
            <kbd className="ml-auto text-xs bg-muted px-1.5 py-0.5 rounded">⌘K</kbd>
          </Button>
          <NotificationCenter />
          <ThemeToggle />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={activeModule === item.id ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-11 transition-all duration-200",
                activeModule === item.id && "bg-primary text-primary-foreground shadow-sm"
              )}
              onClick={() => onModuleChange(item.id)}
            >
              <Icon className="w-5 h-5" />
              {item.label}
              {activeModule === item.id && (
                <div className="w-1 h-1 bg-primary-foreground rounded-full ml-auto" />
              )}
            </Button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="text-xs text-muted-foreground text-center">
          v2.1.0 • Ultimate Edition
        </div>
      </div>
    </div>
  );
}