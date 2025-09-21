import { useState } from "react";
import { Plus, Zap, Calendar, Users, FileText, Music, MessageSquare, Settings } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { toast } from "sonner@2.0.3";
import { ActiveModule } from "../App";

interface QuickActionsProps {
  onModuleSelect: (module: ActiveModule) => void;
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
  action: () => void;
  category: string;
}

export function QuickActions({ onModuleSelect }: QuickActionsProps) {
  const [newEventDialog, setNewEventDialog] = useState(false);
  const [newPrayerDialog, setNewPrayerDialog] = useState(false);
  const [newAnnouncementDialog, setNewAnnouncementDialog] = useState(false);

  const [eventForm, setEventForm] = useState({
    title: "",
    date: "",
    time: "",
    description: "",
    type: ""
  });

  const [prayerForm, setPrayerForm] = useState({
    name: "",
    request: "",
    privacy: "public"
  });

  const [announcementForm, setAnnouncementForm] = useState({
    title: "",
    message: "",
    priority: "normal",
    targetAudience: "all"
  });

  const quickActions: QuickAction[] = [
    {
      id: "new-event",
      label: "New Event",
      icon: <Calendar className="h-4 w-4" />,
      description: "Schedule a church event",
      action: () => setNewEventDialog(true),
      category: "Events"
    },
    {
      id: "prayer-request",
      label: "Prayer Request",
      icon: <MessageSquare className="h-4 w-4" />,
      description: "Submit a prayer request",
      action: () => setNewPrayerDialog(true),
      category: "Ministry"
    },
    {
      id: "announcement",
      label: "Announcement",
      icon: <FileText className="h-4 w-4" />,
      description: "Create church announcement",
      action: () => setNewAnnouncementDialog(true),
      category: "Communication"
    },
    {
      id: "worship-song",
      label: "Add Song",
      icon: <Music className="h-4 w-4" />,
      description: "Add to worship library",
      action: () => {
        onModuleSelect("worship");
        toast.success("Navigated to Worship Module");
      },
      category: "Worship"
    },
    {
      id: "sermon-outline",
      label: "Sermon Outline",
      icon: <FileText className="h-4 w-4" />,
      description: "Generate AI sermon outline",
      action: () => {
        onModuleSelect("sermon");
        toast.success("Navigated to Sermon Module");
      },
      category: "Sermon"
    },
    {
      id: "member-check-in",
      label: "Member Check-in",
      icon: <Users className="h-4 w-4" />,
      description: "Quick attendance check-in",
      action: () => {
        onModuleSelect("admin");
        toast.success("Navigated to Admin Module");
      },
      category: "Administration"
    }
  ];

  const handleCreateEvent = () => {
    if (!eventForm.title || !eventForm.date || !eventForm.time) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Simulate event creation
    toast.success(`Event "${eventForm.title}" created successfully!`);
    setNewEventDialog(false);
    setEventForm({ title: "", date: "", time: "", description: "", type: "" });
  };

  const handleSubmitPrayer = () => {
    if (!prayerForm.name || !prayerForm.request) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Simulate prayer request submission
    toast.success("Prayer request submitted successfully!");
    setNewPrayerDialog(false);
    setPrayerForm({ name: "", request: "", privacy: "public" });
  };

  const handleCreateAnnouncement = () => {
    if (!announcementForm.title || !announcementForm.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Simulate announcement creation
    toast.success("Announcement created and will be published!");
    setNewAnnouncementDialog(false);
    setAnnouncementForm({ title: "", message: "", priority: "normal", targetAudience: "all" });
  };

  const categories = [...new Set(quickActions.map(action => action.category))];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Zap className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Quick Actions</h3>
      </div>

      {categories.map(category => (
        <div key={category} className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {category}
            </Badge>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {quickActions
              .filter(action => action.category === category)
              .map(action => (
                <Card 
                  key={action.id} 
                  className="cursor-pointer hover:shadow-md transition-all duration-200 hover:scale-105"
                  onClick={action.action}
                >
                  <CardContent className="p-4">
                    <div className="flex flex-col items-center text-center space-y-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {action.icon}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{action.label}</p>
                        <p className="text-xs text-muted-foreground">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      ))}

      {/* New Event Dialog */}
      <Dialog open={newEventDialog} onOpenChange={setNewEventDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Event</DialogTitle>
            <DialogDescription>
              Schedule a new church event for your congregation
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="event-title">Event Title *</Label>
              <Input
                id="event-title"
                value={eventForm.title}
                onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                placeholder="Youth Group Meeting"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="event-date">Date *</Label>
                <Input
                  id="event-date"
                  type="date"
                  value={eventForm.date}
                  onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="event-time">Time *</Label>
                <Input
                  id="event-time"
                  type="time"
                  value={eventForm.time}
                  onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="event-type">Event Type</Label>
              <Select value={eventForm.type} onValueChange={(value) => setEventForm({ ...eventForm, type: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="worship">Worship Service</SelectItem>
                  <SelectItem value="bible-study">Bible Study</SelectItem>
                  <SelectItem value="youth">Youth Event</SelectItem>
                  <SelectItem value="outreach">Outreach</SelectItem>
                  <SelectItem value="fellowship">Fellowship</SelectItem>
                  <SelectItem value="prayer">Prayer Meeting</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="event-description">Description</Label>
              <Textarea
                id="event-description"
                value={eventForm.description}
                onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                placeholder="Event details and additional information..."
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewEventDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateEvent}>
                Create Event
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Prayer Request Dialog */}
      <Dialog open={newPrayerDialog} onOpenChange={setNewPrayerDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit Prayer Request</DialogTitle>
            <DialogDescription>
              Share your prayer needs with the church community
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="prayer-name">Your Name *</Label>
              <Input
                id="prayer-name"
                value={prayerForm.name}
                onChange={(e) => setPrayerForm({ ...prayerForm, name: e.target.value })}
                placeholder="Enter your name"
              />
            </div>
            <div>
              <Label htmlFor="prayer-request">Prayer Request *</Label>
              <Textarea
                id="prayer-request"
                value={prayerForm.request}
                onChange={(e) => setPrayerForm({ ...prayerForm, request: e.target.value })}
                placeholder="Please share what you would like us to pray for..."
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="prayer-privacy">Privacy Setting</Label>
              <Select value={prayerForm.privacy} onValueChange={(value) => setPrayerForm({ ...prayerForm, privacy: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">Public - Share with congregation</SelectItem>
                  <SelectItem value="leaders">Leaders Only</SelectItem>
                  <SelectItem value="anonymous">Anonymous</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewPrayerDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitPrayer}>
                Submit Request
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Announcement Dialog */}
      <Dialog open={newAnnouncementDialog} onOpenChange={setNewAnnouncementDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Announcement</DialogTitle>
            <DialogDescription>
              Share important news with your congregation
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="announcement-title">Title *</Label>
              <Input
                id="announcement-title"
                value={announcementForm.title}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })}
                placeholder="Announcement title"
              />
            </div>
            <div>
              <Label htmlFor="announcement-message">Message *</Label>
              <Textarea
                id="announcement-message"
                value={announcementForm.message}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, message: e.target.value })}
                placeholder="Write your announcement message..."
                rows={4}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="announcement-priority">Priority</Label>
                <Select value={announcementForm.priority} onValueChange={(value) => setAnnouncementForm({ ...announcementForm, priority: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="announcement-audience">Target Audience</Label>
                <Select value={announcementForm.targetAudience} onValueChange={(value) => setAnnouncementForm({ ...announcementForm, targetAudience: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Members</SelectItem>
                    <SelectItem value="adults">Adults Only</SelectItem>
                    <SelectItem value="youth">Youth Group</SelectItem>
                    <SelectItem value="volunteers">Volunteers</SelectItem>
                    <SelectItem value="leaders">Leadership Team</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewAnnouncementDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateAnnouncement}>
                Create Announcement
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}