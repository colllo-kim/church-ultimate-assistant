import { 
  Calendar, 
  Users, 
  TrendingUp, 
  Heart, 
  BookOpen, 
  Music,
  Book,
  Camera,
  Settings,
  Sparkles,
  Clock,
  MessageSquare,
  Plus
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { ActiveModule } from "../App";
import { AdvancedAnalytics } from "./AdvancedAnalytics";
import { QuickActions } from "./QuickActions";
import { SettingsPanel } from "./SettingsPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface DashboardProps {
  onModuleSelect: (module: ActiveModule) => void;
}

export function Dashboard({ onModuleSelect }: DashboardProps) {
  const quickStats = [
    { label: "Sunday Attendance", value: "347", change: "+12%" },
    { label: "Active Prayer Requests", value: "23", change: "+3" },
    { label: "Upcoming Events", value: "8", change: "This week" },
    { label: "Engagement Score", value: "94%", change: "+5%" },
  ];

  const quickActionItems = [
    { 
      title: "Prepare Sermon", 
      description: "AI-powered sermon preparation tools",
      icon: BookOpen,
      module: "sermon" as ActiveModule,
      color: "bg-blue-500"
    },
    { 
      title: "Worship Planning", 
      description: "Music and worship coordination",
      icon: Music,
      module: "worship" as ActiveModule,
      color: "bg-purple-500"
    },
    { 
      title: "Bible Study", 
      description: "Interactive scripture tools",
      icon: Book,
      module: "bible" as ActiveModule,
      color: "bg-green-500"
    },
    { 
      title: "Live Stream", 
      description: "Start or manage live services",
      icon: Camera,
      module: "media" as ActiveModule,
      color: "bg-red-500"
    },
  ];

  const upcomingEvents = [
    { title: "Sunday Morning Service", time: "Today, 10:30 AM", attendees: 347 },
    { title: "Bible Study Group", time: "Wed, 7:00 PM", attendees: 45 },
    { title: "Youth Fellowship", time: "Fri, 6:30 PM", attendees: 28 },
    { title: "Community Outreach", time: "Sat, 9:00 AM", attendees: 67 },
  ];

  const recentActivity = [
    { action: "Sermon uploaded", details: "\"Faith in Uncertain Times\"", time: "2 hours ago" },
    { action: "Prayer request added", details: "Healing for Mrs. Johnson", time: "4 hours ago" },
    { action: "Worship set updated", details: "Sunday morning service", time: "6 hours ago" },
    { action: "New member joined", details: "Sarah Williams family", time: "1 day ago" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, Pastor John</h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening at Grace Community Church today
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            Service Live
          </Badge>
          <Button onClick={() => onModuleSelect("ultimate")}>
            <Sparkles className="w-4 h-4 mr-2" />
            Ultimate Mode
          </Button>
        </div>
      </div>

      {/* Enhanced Dashboard with Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="actions">Quick Actions</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickStats.map((stat, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary" className="text-xs">
                        {stat.change}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Module Quick Access
                <Button variant="ghost" size="sm">
                  <Plus className="w-4 h-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActionItems.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      className="h-24 flex-col gap-2 hover:bg-accent hover:scale-105 transition-all duration-200"
                      onClick={() => onModuleSelect(action.module)}
                    >
                      <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="text-center">
                        <div className="font-medium text-sm">{action.title}</div>
                        <div className="text-xs text-muted-foreground">{action.description}</div>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Upcoming Events */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Upcoming Events
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => onModuleSelect("admin")}>
                  View All
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                    <div>
                      <p className="font-medium">{event.title}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {event.time}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Users className="w-3 h-3" />
                      {event.attendees}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Recent Activity
                </CardTitle>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.details}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics">
          <AdvancedAnalytics />
        </TabsContent>

        <TabsContent value="actions">
          <QuickActions onModuleSelect={onModuleSelect} />
        </TabsContent>

        <TabsContent value="settings">
          <SettingsPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}