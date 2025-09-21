import { useState } from "react";
import { 
  Users, 
  QrCode, 
  DollarSign, 
  Calendar, 
  Megaphone,
  UserCheck,
  Camera,
  CreditCard,
  TrendingUp,
  Clock,
  Settings,
  Bell,
  Shield,
  BarChart3
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export function AdminModule() {
  const [selectedEvent, setSelectedEvent] = useState("");
  const [announcementText, setAnnouncementText] = useState("");

  const attendanceData = {
    today: 347,
    lastWeek: 312,
    average: 298,
    growth: "+11.2%"
  };

  const upcomingEvents = [
    {
      id: 1,
      title: "Sunday Morning Service",
      date: "2024-01-21",
      time: "10:30 AM",
      expectedAttendance: 350,
      currentRSVP: 287,
      status: "confirmed"
    },
    {
      id: 2,
      title: "Bible Study Group",
      date: "2024-01-24",
      time: "7:00 PM", 
      expectedAttendance: 45,
      currentRSVP: 38,
      status: "confirmed"
    },
    {
      id: 3,
      title: "Youth Fellowship",
      date: "2024-01-26",
      time: "6:30 PM",
      expectedAttendance: 28,
      currentRSVP: 22,
      status: "planning"
    }
  ];

  const offeringData = {
    today: 2840,
    thisWeek: 12450,
    thisMonth: 48920,
    goal: 55000,
    goalProgress: 89
  };

  const paymentMethods = [
    { type: "Card", amount: 1680, percentage: 59 },
    { type: "Cash", amount: 840, percentage: 30 },
    { type: "Bank Transfer", amount: 320, percentage: 11 }
  ];

  const announcements = [
    {
      title: "Welcome Visitors",
      content: "We're glad you're here! Please visit our welcome center after service.",
      schedule: "Before Service",
      priority: "high"
    },
    {
      title: "Bible Study Signup",
      content: "Join us Wednesday evenings for our new study series on faith.",
      schedule: "After Service",
      priority: "medium"
    },
    {
      title: "Community Outreach",
      content: "Volunteer opportunities available for our Saturday community service.",
      schedule: "During Announcements",
      priority: "low"
    }
  ];

  const memberMetrics = [
    { category: "Total Members", count: 456, change: "+12" },
    { category: "New Members", count: 23, change: "+8" },
    { category: "Active Volunteers", count: 89, change: "+5" },
    { category: "Small Groups", count: 12, change: "+2" }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Administration & Management</h1>
          <p className="text-muted-foreground mt-1">
            Attendance tracking, payments, events, and automated announcements
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          <Button>
            <BarChart3 className="w-4 h-4 mr-2" />
            Reports
          </Button>
        </div>
      </div>

      <Tabs defaultValue="attendance" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="payments">Offerings</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
        </TabsList>

        <TabsContent value="attendance" className="space-y-6">
          {/* Attendance Overview */}
          <div className="grid lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Today's Attendance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{attendanceData.today}</div>
                  <p className="text-sm text-muted-foreground">people present</p>
                  <Badge variant="secondary" className="mt-2">+{attendanceData.today - attendanceData.lastWeek}</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Weekly Average</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{attendanceData.average}</div>
                  <p className="text-sm text-muted-foreground">average attendance</p>
                  <Badge variant="outline" className="mt-2 text-green-600">{attendanceData.growth}</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Check-in Methods</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">QR Code</span>
                  <Badge variant="secondary">185</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Facial Recognition</span>
                  <Badge variant="secondary">92</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Manual</span>
                  <Badge variant="secondary">70</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Member Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {memberMetrics.slice(0, 2).map((metric, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm">{metric.category}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{metric.count}</span>
                      <Badge variant="outline" className="text-xs">{metric.change}</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Attendance Tools */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="w-5 h-5" />
                  QR Code Check-in
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="w-32 h-32 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <QrCode className="w-16 h-16 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Scan to Check In</p>
                  <p className="text-sm text-muted-foreground">gracechurch.com/checkin</p>
                  <p className="text-sm text-muted-foreground">Event Code: SUN0121</p>
                </div>
                <Button className="w-full">
                  <UserCheck className="w-4 h-4 mr-2" />
                  Generate New Code
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  Facial Recognition Setup
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Enable Facial Recognition</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Auto-capture Photos</label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Privacy Mode</label>
                    <Switch defaultChecked />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Recognition Accuracy</span>
                    <span>94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>

                <Button variant="outline" className="w-full">
                  <Shield className="w-4 h-4 mr-2" />
                  Privacy Settings
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Attendance Analytics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Attendance Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                {memberMetrics.map((metric, index) => (
                  <div key={index} className="text-center p-4 rounded-lg border">
                    <div className="text-2xl font-bold">{metric.count}</div>
                    <div className="text-sm text-muted-foreground">{metric.category}</div>
                    <Badge variant="outline" className="text-xs mt-1">{metric.change}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          {/* Offering Overview */}
          <div className="grid lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Today's Offerings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">${offeringData.today.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">collected today</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">${offeringData.thisWeek.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">weekly total</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Monthly Goal</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold">${offeringData.thisMonth.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">of ${offeringData.goal.toLocaleString()}</p>
                  <Progress value={offeringData.goalProgress} className="w-full" />
                  <p className="text-xs text-muted-foreground">{offeringData.goalProgress}% of goal</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Payment Methods</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {paymentMethods.map((method, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm">{method.type}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">${method.amount}</span>
                      <Badge variant="outline" className="text-xs">{method.percentage}%</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Payment Interface */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Smart Payment System
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-6 border-2 border-dashed border-border rounded-lg">
                  <DollarSign className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="font-medium">Tap to Pay Interface</p>
                  <p className="text-sm text-muted-foreground">NFC and contactless payments enabled</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline">Quick $25</Button>
                  <Button variant="outline">Quick $50</Button>
                  <Button variant="outline">Quick $100</Button>
                  <Button variant="outline">Custom Amount</Button>
                </div>

                <Button className="w-full">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure Payment Options
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { amount: 50, method: "Card", time: "2 minutes ago", anonymous: false },
                    { amount: 25, method: "Cash", time: "5 minutes ago", anonymous: true },
                    { amount: 100, method: "Bank Transfer", time: "8 minutes ago", anonymous: false },
                    { amount: 75, method: "Card", time: "12 minutes ago", anonymous: false },
                  ].map((transaction, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <DollarSign className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">${transaction.amount}</p>
                          <p className="text-xs text-muted-foreground">{transaction.method}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">{transaction.time}</p>
                        {transaction.anonymous && (
                          <Badge variant="outline" className="text-xs">Anonymous</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Financial Analytics */}
          <Card>
            <CardHeader>
              <CardTitle>Financial Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-blue-600">156</div>
                  <div className="text-sm text-muted-foreground">Total Donors Today</div>
                  <div className="text-xs text-green-600">+12% vs last week</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-green-600">$18.25</div>
                  <div className="text-sm text-muted-foreground">Average Donation</div>
                  <div className="text-xs text-green-600">+5% vs last week</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-purple-600">78%</div>
                  <div className="text-sm text-muted-foreground">Digital Payments</div>
                  <div className="text-xs text-green-600">+15% vs last month</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events" className="space-y-6">
          {/* Event Management */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Upcoming Events
                </CardTitle>
                <Button size="sm">Add Event</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div 
                      key={event.id}
                      className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                        selectedEvent === event.id.toString() ? 'bg-accent border-primary' : 'hover:bg-accent'
                      }`}
                      onClick={() => setSelectedEvent(event.id.toString())}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium">{event.title}</h4>
                          <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                            <Clock className="w-3 h-3" />
                            {event.date} at {event.time}
                          </p>
                        </div>
                        <Badge variant={event.status === 'confirmed' ? 'default' : 'secondary'}>
                          {event.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">RSVP: {event.currentRSVP}/{event.expectedAttendance}</span>
                        <Progress 
                          value={(event.currentRSVP / event.expectedAttendance) * 100} 
                          className="w-20 h-2"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedEvent ? (
                  <div className="space-y-4">
                    {(() => {
                      const event = upcomingEvents.find(e => e.id.toString() === selectedEvent);
                      return event ? (
                        <>
                          <div>
                            <h4 className="font-medium mb-2">{event.title}</h4>
                            <p className="text-sm text-muted-foreground">{event.date} at {event.time}</p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Expected Attendance</span>
                              <span>{event.expectedAttendance}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Current RSVPs</span>
                              <span>{event.currentRSVP}</span>
                            </div>
                            <Progress value={(event.currentRSVP / event.expectedAttendance) * 100} />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <Button size="sm">Edit Event</Button>
                            <Button variant="outline" size="sm">Send Reminder</Button>
                            <Button variant="outline" size="sm">View RSVPs</Button>
                            <Button variant="outline" size="sm">Check-in QR</Button>
                          </div>
                        </>
                      ) : null;
                    })()}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    Select an event to view details
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Event Analytics */}
          <Card>
            <CardHeader>
              <CardTitle>Event Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-blue-600">8</div>
                  <div className="text-sm text-muted-foreground">Events This Month</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-green-600">89%</div>
                  <div className="text-sm text-muted-foreground">Average Attendance</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-purple-600">347</div>
                  <div className="text-sm text-muted-foreground">Total RSVPs</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-orange-600">12</div>
                  <div className="text-sm text-muted-foreground">Upcoming Events</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="announcements" className="space-y-6">
          {/* Announcement Management */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Megaphone className="w-5 h-5" />
                  Create Announcement
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Announcement title..." />
                <Textarea 
                  placeholder="Write your announcement here..."
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  className="min-h-24"
                />
                
                <div className="grid grid-cols-2 gap-3">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="When to display" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="before">Before Service</SelectItem>
                      <SelectItem value="during">During Announcements</SelectItem>
                      <SelectItem value="after">After Service</SelectItem>
                      <SelectItem value="continuous">Continuous</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High Priority</SelectItem>
                      <SelectItem value="medium">Medium Priority</SelectItem>
                      <SelectItem value="low">Low Priority</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1">Schedule</Button>
                  <Button variant="outline" className="flex-1">Save Draft</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active Announcements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {announcements.map((announcement, index) => (
                    <div key={index} className="p-3 rounded-lg border">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-sm">{announcement.title}</h4>
                        <div className="flex gap-1">
                          <Badge 
                            variant={announcement.priority === 'high' ? 'default' : 'outline'}
                            className="text-xs"
                          >
                            {announcement.priority}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <Bell className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{announcement.content}</p>
                      <p className="text-xs text-muted-foreground">{announcement.schedule}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Announcement Display */}
          <Card>
            <CardHeader>
              <CardTitle>Live Announcement Display</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-black text-white p-8 rounded-lg text-center min-h-32 flex flex-col justify-center">
                <h3 className="text-xl font-semibold mb-2">Welcome to Grace Community Church!</h3>
                <p className="text-sm opacity-90">
                  We're glad you're here today. Please visit our welcome center after service.
                </p>
              </div>
              
              <div className="flex justify-center gap-3 mt-4">
                <Button variant="outline">Previous</Button>
                <Button>Next Announcement</Button>
                <Button variant="outline">Clear Display</Button>
              </div>
            </CardContent>
          </Card>

          {/* Automation Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Automation Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Auto-display welcome message</label>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Birthday announcements</label>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Event reminders</label>
                      <Switch />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Visitor follow-up prompts</label>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Offering information</label>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Emergency alerts</label>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}