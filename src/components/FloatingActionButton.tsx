import { useState } from "react";
import { Plus, X, Zap, Calendar, MessageSquare, Music, FileText, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion, AnimatePresence } from "motion/react";
import { ActiveModule } from "../App";

interface FloatingActionButtonProps {
  onModuleSelect: (module: ActiveModule) => void;
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  action: () => void;
}

export function FloatingActionButton({ onModuleSelect }: FloatingActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const quickActions: QuickAction[] = [
    {
      id: "ultimate",
      label: "AI Assistant",
      icon: <Zap className="w-4 h-4" />,
      color: "bg-purple-500 hover:bg-purple-600",
      action: () => onModuleSelect("ultimate")
    },
    {
      id: "event",
      label: "New Event",
      icon: <Calendar className="w-4 h-4" />,
      color: "bg-blue-500 hover:bg-blue-600",
      action: () => onModuleSelect("admin")
    },
    {
      id: "prayer",
      label: "Prayer Request",
      icon: <MessageSquare className="w-4 h-4" />,
      color: "bg-green-500 hover:bg-green-600",
      action: () => onModuleSelect("admin")
    },
    {
      id: "worship",
      label: "Add Song",
      icon: <Music className="w-4 h-4" />,
      color: "bg-pink-500 hover:bg-pink-600",
      action: () => onModuleSelect("worship")
    },
    {
      id: "sermon",
      label: "Sermon Note",
      icon: <FileText className="w-4 h-4" />,
      color: "bg-orange-500 hover:bg-orange-600",
      action: () => onModuleSelect("sermon")
    },
    {
      id: "member",
      label: "Add Member",
      icon: <Users className="w-4 h-4" />,
      color: "bg-teal-500 hover:bg-teal-600",
      action: () => onModuleSelect("admin")
    }
  ];

  const handleActionClick = (action: QuickAction) => {
    action.action();
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-16 right-0 space-y-2"
          >
            {quickActions.map((action, index) => (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, x: 20, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: 20, y: 10 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-0">
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-3 p-4 h-auto"
                      onClick={() => handleActionClick(action)}
                    >
                      <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center text-white`}>
                        {action.icon}
                      </div>
                      <span className="font-medium">{action.label}</span>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          size="lg"
          className={`w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 ${
            isOpen 
              ? "bg-red-500 hover:bg-red-600 rotate-45" 
              : "bg-primary hover:bg-primary/90"
          }`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Plus className="w-6 h-6" />
          )}
        </Button>
      </motion.div>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}