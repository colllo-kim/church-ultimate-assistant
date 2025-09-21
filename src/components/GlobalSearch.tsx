import { useState, useEffect } from "react";
import { Search, Command, Calendar, Book, Music, FileText, Settings, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ActiveModule } from "../App";

interface SearchResult {
  id: string;
  title: string;
  description: string;
  module: ActiveModule;
  icon: React.ReactNode;
  action: () => void;
}

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onModuleSelect: (module: ActiveModule) => void;
}

export function GlobalSearch({ isOpen, onClose, onModuleSelect }: GlobalSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  const searchData: SearchResult[] = [
    {
      id: "dashboard",
      title: "Dashboard",
      description: "Overview of church activities and analytics",
      module: "dashboard",
      icon: <Calendar className="w-4 h-4" />,
      action: () => onModuleSelect("dashboard")
    },
    {
      id: "sermon-ai",
      title: "AI Sermon Assistant",
      description: "Generate sermon outlines and content with AI",
      module: "sermon",
      icon: <Book className="w-4 h-4" />,
      action: () => onModuleSelect("sermon")
    },
    {
      id: "worship-songs",
      title: "Worship Songs Library",
      description: "Manage and display worship songs with lyrics",
      module: "worship",
      icon: <Music className="w-4 h-4" />,
      action: () => onModuleSelect("worship")
    },
    {
      id: "bible-study",
      title: "Interactive Bible Study",
      description: "Multi-version Bible with cross-references",
      module: "bible",
      icon: <Book className="w-4 h-4" />,
      action: () => onModuleSelect("bible")
    },
    {
      id: "sermon-notes",
      title: "Sermon Notes",
      description: "Take and organize sermon notes",
      module: "notes",
      icon: <FileText className="w-4 h-4" />,
      action: () => onModuleSelect("notes")
    },
    {
      id: "media-center",
      title: "Media Center",
      description: "Manage livestreams and social media",
      module: "media",
      icon: <FileText className="w-4 h-4" />,
      action: () => onModuleSelect("media")
    },
    {
      id: "admin-panel",
      title: "Administration",
      description: "Church administration and member management",
      module: "admin",
      icon: <Settings className="w-4 h-4" />,
      action: () => onModuleSelect("admin")
    },
    {
      id: "ultimate-features",
      title: "Ultimate AI Features",
      description: "Advanced AI tools and automation",
      module: "ultimate",
      icon: <Zap className="w-4 h-4" />,
      action: () => onModuleSelect("ultimate")
    }
  ];

  useEffect(() => {
    if (query.trim() === "") {
      setResults(searchData.slice(0, 5));
    } else {
      const filtered = searchData.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (!isOpen) {
          // This would be handled by parent component
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSelect = (result: SearchResult) => {
    result.action();
    onClose();
    setQuery("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] p-0">
        <DialogHeader className="px-6 pt-6 pb-4">
          <DialogTitle className="flex items-center gap-2">
            <Search className="w-5 h-5" />
            Search Church Assistant
          </DialogTitle>
          <DialogDescription>
            Search for modules, features, and content across the app
          </DialogDescription>
        </DialogHeader>
        
        <div className="px-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Type to search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10"
              autoFocus
            />
          </div>
        </div>

        <div className="max-h-[300px] overflow-y-auto px-6 pb-6">
          {results.length > 0 ? (
            <div className="space-y-2 mt-4">
              {results.map((result) => (
                <div
                  key={result.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent cursor-pointer transition-colors"
                  onClick={() => handleSelect(result)}
                >
                  <div className="flex-shrink-0">
                    {result.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium truncate">{result.title}</p>
                      <Badge variant="secondary" className="text-xs">
                        {result.module}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {result.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No results found for "{query}"</p>
            </div>
          )}
        </div>

        <div className="px-6 py-3 border-t bg-muted/30">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Pro tip: Use keyboard shortcuts for faster navigation</span>
            <div className="flex items-center gap-1">
              <kbd className="px-2 py-1 bg-muted rounded-sm text-xs">
                ⌘K
              </kbd>
              <span>to search</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}