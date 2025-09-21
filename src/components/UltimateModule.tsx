import { useState } from "react";
import { 
  Sparkles, 
  Heart, 
  MessageSquare, 
  Lightbulb, 
  Zap,
  Brain,
  Eye,
  Smile,
  TrendingUp,
  Bot,
  Search,
  Users,
  Calendar,
  Monitor,
  Volume2,
  Settings,
  BookOpen
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";

export function UltimateModule() {
  const [chatInput, setChatInput] = useState("");
  const [prayerRequest, setPrayerRequest] = useState("");

  const prayerRequests = [
    {
      id: 1,
      request: "Prayer for healing for Mrs. Johnson who is recovering from surgery",
      category: "Healing",
      priority: "urgent",
      submitted: "2 hours ago",
      status: "active"
    },
    {
      id: 2,
      request: "Guidance for young adults seeking career direction",
      category: "Guidance",
      priority: "normal",
      submitted: "4 hours ago",
      status: "active"
    },
    {
      id: 3,
      request: "Thanksgiving for safe travel and family reunion",
      category: "Thanksgiving",
      priority: "normal",
      submitted: "6 hours ago",
      status: "answered"
    },
    {
      id: 4,
      request: "Comfort for families dealing with loss and grief",
      category: "Comfort",
      priority: "urgent",
      submitted: "1 day ago",
      status: "active"
    }
  ];

  const emotionData = {
    overall: 82,
    breakdown: [
      { emotion: "Joy", percentage: 45, color: "bg-yellow-500" },
      { emotion: "Peace", percentage: 25, color: "bg-blue-500" },
      { emotion: "Gratitude", percentage: 20, color: "bg-green-500" },
      { emotion: "Hope", percentage: 10, color: "bg-purple-500" }
    ]
  };

  const lightingEffects = [
    { name: "Peaceful Blue", mood: "calm", active: false },
    { name: "Joyful Gold", mood: "celebration", active: true },
    { name: "Reflective Purple", mood: "contemplation", active: false },
    { name: "Energetic White", mood: "worship", active: false },
  ];

  const aiInsights = [
    {
      type: "Engagement Peak",
      insight: "Highest engagement during worship music (78% attention rate)",
      action: "Consider extending worship time next week"
    },
    {
      type: "Prayer Trend",
      insight: "25% increase in healing prayer requests this month",
      action: "Plan a special healing service or prayer workshop"
    },
    {
      type: "Demographic Shift",
      insight: "42% more young adults attending evening services",
      action: "Adapt content and music for younger audience"
    }
  ];

  const chatHistory = [
    { type: "user", message: "What was the main theme of last Sunday's sermon?" },
    { type: "ai", message: "Last Sunday's sermon focused on 'Faith in Uncertain Times' with key passages from Hebrews 11:1 and Romans 8:28. The main points covered understanding God's plan, walking by faith, and finding peace in uncertainty." },
    { type: "user", message: "Can you provide a summary for small group discussion?" },
    { type: "ai", message: "Here's a discussion guide: 1) Share a time when you had to trust God in uncertainty 2) How does Hebrews 11:1 define faith? 3) What practical steps can we take to strengthen our faith? 4) How has God shown faithfulness in your life?" }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-primary" />
            Ultimate Features
          </h1>
          <p className="text-muted-foreground mt-1">
            Advanced AI capabilities, emotion tracking, and immersive church technology
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            AI Settings
          </Button>
          <Button>
            <Brain className="w-4 h-4 mr-2" />
            AI Dashboard
          </Button>
        </div>
      </div>

      <Tabs defaultValue="prayer" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="prayer">Prayer Management</TabsTrigger>
          <TabsTrigger value="emotion">Emotion Tracking</TabsTrigger>
          <TabsTrigger value="lighting">Smart Lighting</TabsTrigger>
          <TabsTrigger value="ai-chat">AI Chatbot</TabsTrigger>
        </TabsList>

        <TabsContent value="prayer" className="space-y-6">
          {/* Prayer Request Management */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  Submit Prayer Request
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea 
                  placeholder="Share your prayer request here..."
                  value={prayerRequest}
                  onChange={(e) => setPrayerRequest(e.target.value)}
                  className="min-h-24"
                />
                
                <div className="grid grid-cols-2 gap-3">
                  <select className="w-full p-2 border rounded-md">
                    <option value="">Select Category</option>
                    <option value="healing">Healing</option>
                    <option value="guidance">Guidance</option>
                    <option value="thanksgiving">Thanksgiving</option>
                    <option value="comfort">Comfort</option>
                    <option value="provision">Provision</option>
                  </select>
                  
                  <select className="w-full p-2 border rounded-md">
                    <option value="normal">Normal Priority</option>
                    <option value="urgent">Urgent</option>
                    <option value="routine">Routine</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Anonymous Request</label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Share with Prayer Team</label>
                    <Switch defaultChecked />
                  </div>
                </div>

                <Button className="w-full">
                  <Heart className="w-4 h-4 mr-2" />
                  Submit Prayer Request
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Prayer Request Queue</CardTitle>
                <Button variant="outline" size="sm">
                  <Eye className="w-3 h-3 mr-1" />
                  Display Mode
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {prayerRequests.map((request) => (
                    <div key={request.id} className="p-3 rounded-lg border">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex gap-2">
                          <Badge variant="outline" className="text-xs">{request.category}</Badge>
                          <Badge 
                            variant={request.priority === 'urgent' ? 'destructive' : 'secondary'}
                            className="text-xs"
                          >
                            {request.priority}
                          </Badge>
                        </div>
                        <span className="text-xs text-muted-foreground">{request.submitted}</span>
                      </div>
                      <p className="text-sm mb-2">{request.request}</p>
                      <div className="flex items-center justify-between">
                        <Badge 
                          variant={request.status === 'active' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {request.status}
                        </Badge>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Heart className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Eye className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Prayer Display Screen */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="w-5 h-5" />
                Live Prayer Display
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-br from-blue-900 to-purple-900 text-white p-8 rounded-lg text-center min-h-40 flex flex-col justify-center">
                <h3 className="text-2xl font-semibold mb-4">Let Us Pray Together</h3>
                <p className="text-lg mb-2">"Prayer for healing for Mrs. Johnson who is recovering from surgery"</p>
                <p className="text-sm opacity-75">Category: Healing • Submitted 2 hours ago</p>
              </div>
              
              <div className="flex justify-center gap-3 mt-4">
                <Button variant="outline">Previous</Button>
                <Button>Next Prayer</Button>
                <Button variant="outline">Auto-cycle</Button>
              </div>
            </CardContent>
          </Card>

          {/* Prayer Analytics */}
          <Card>
            <CardHeader>
              <CardTitle>Prayer Request Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-blue-600">23</div>
                  <div className="text-sm text-muted-foreground">Active Requests</div>
                  <div className="text-xs text-green-600">+3 today</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-green-600">18</div>
                  <div className="text-sm text-muted-foreground">Answered Prayers</div>
                  <div className="text-xs text-green-600">This week</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-purple-600">67%</div>
                  <div className="text-sm text-muted-foreground">Healing Requests</div>
                  <div className="text-xs text-muted-foreground">Most common</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-orange-600">5.2</div>
                  <div className="text-sm text-muted-foreground">Avg per Day</div>
                  <div className="text-xs text-green-600">+12% this month</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="emotion" className="space-y-6">
          {/* Emotion Tracking Dashboard */}
          <div className="grid lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smile className="w-5 h-5" />
                  Overall Engagement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="text-4xl font-bold text-primary">{emotionData.overall}%</div>
                  <p className="text-sm text-muted-foreground">Congregation Engagement</p>
                  <Progress value={emotionData.overall} className="w-full" />
                  <Badge variant="secondary" className="bg-green-100 text-green-700">Excellent</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Emotion Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emotionData.breakdown.map((emotion, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className={`w-4 h-4 rounded-full ${emotion.color}`}></div>
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium">{emotion.emotion}</span>
                          <span>{emotion.percentage}%</span>
                        </div>
                        <Progress value={emotion.percentage} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Real-time Emotion Feed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Real-time Emotion Feed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { time: "Just now", emotion: "Joy", intensity: "High", section: "Worship Music" },
                  { time: "30s ago", emotion: "Peace", intensity: "Medium", section: "Prayer Time" },
                  { time: "1m ago", emotion: "Gratitude", intensity: "High", section: "Testimonial" },
                  { time: "2m ago", emotion: "Hope", intensity: "Medium", section: "Scripture Reading" },
                ].map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <div>
                        <span className="font-medium text-sm">{entry.emotion}</span>
                        <span className="text-xs text-muted-foreground ml-2">({entry.intensity})</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">{entry.section}</p>
                      <p className="text-xs text-muted-foreground">{entry.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Engagement Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                AI Engagement Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiInsights.map((insight, index) => (
                  <div key={index} className="p-4 rounded-lg border">
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="outline">{insight.type}</Badge>
                      <Button variant="ghost" size="sm">
                        <Lightbulb className="w-3 h-3" />
                      </Button>
                    </div>
                    <p className="text-sm mb-2">{insight.insight}</p>
                    <p className="text-xs text-muted-foreground font-medium">Suggested Action: {insight.action}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lighting" className="space-y-6">
          {/* Lighting Control */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Emotion-Responsive Lighting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {lightingEffects.map((effect, index) => (
                    <Button
                      key={index}
                      variant={effect.active ? "default" : "outline"}
                      className="h-16 flex-col gap-1"
                    >
                      <div className={`w-6 h-6 rounded-full ${
                        effect.name.includes('Blue') ? 'bg-blue-500' :
                        effect.name.includes('Gold') ? 'bg-yellow-500' :
                        effect.name.includes('Purple') ? 'bg-purple-500' : 'bg-white'
                      }`}></div>
                      <span className="text-xs">{effect.name}</span>
                    </Button>
                  ))}
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Auto-sync with emotions</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Respond to sermon tone</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Music visualization</label>
                    <Switch />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lighting Effects Control</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Brightness</label>
                    <Slider value={[75]} max={100} step={1} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Color Saturation</label>
                    <Slider value={[60]} max={100} step={1} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Transition Speed</label>
                    <Slider value={[30]} max={100} step={1} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Effect Intensity</label>
                    <Slider value={[80]} max={100} step={1} />
                  </div>
                </div>

                <Button className="w-full">
                  <Settings className="w-4 h-4 mr-2" />
                  Advanced Settings
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Lighting Presets */}
          <Card>
            <CardHeader>
              <CardTitle>Sermon-Synchronized Presets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { name: "Opening Welcome", description: "Warm, inviting golden light", color: "bg-yellow-400" },
                  { name: "Worship Time", description: "Dynamic, responsive to music", color: "bg-blue-500" },
                  { name: "Prayer Moment", description: "Soft, contemplative purple", color: "bg-purple-500" },
                  { name: "Sermon Focus", description: "Bright, attention-directing", color: "bg-white" },
                  { name: "Communion", description: "Sacred, reverent amber", color: "bg-orange-600" },
                  { name: "Benediction", description: "Peaceful, sending blue", color: "bg-blue-600" },
                ].map((preset, index) => (
                  <div key={index} className="p-4 rounded-lg border text-center">
                    <div className={`w-12 h-12 ${preset.color} rounded-full mx-auto mb-3`}></div>
                    <h4 className="font-medium mb-1">{preset.name}</h4>
                    <p className="text-sm text-muted-foreground">{preset.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-chat" className="space-y-6">
          {/* AI Chatbot Interface */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="w-5 h-5" />
                  Church AI Assistant
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="h-64 border rounded-lg p-4 overflow-y-auto bg-muted/20">
                    {chatHistory.map((message, index) => (
                      <div key={index} className={`mb-3 ${message.type === 'user' ? 'text-right' : ''}`}>
                        <div className={`inline-block p-3 rounded-lg max-w-[80%] ${
                          message.type === 'user' 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-white border'
                        }`}>
                          <p className="text-sm">{message.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Ask about sermons, scriptures, or church info..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1"
                    />
                    <Button>
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Search Examples</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    "What was last week's sermon about?",
                    "Find sermons about faith",
                    "When is the next baptism service?",
                    "Show me verses about love",
                    "What are the prayer requests?",
                    "Summarize the youth group schedule"
                  ].map((example, index) => (
                    <Button 
                      key={index}
                      variant="outline" 
                      className="w-full text-left justify-start text-sm h-auto p-3"
                      onClick={() => setChatInput(example)}
                    >
                      <Search className="w-3 h-3 mr-2 flex-shrink-0" />
                      {example}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Capabilities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                AI Assistant Capabilities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg border text-center">
                  <BookOpen className="w-8 h-8 mx-auto mb-3 text-blue-600" />
                  <h4 className="font-medium mb-2">Sermon Search</h4>
                  <p className="text-sm text-muted-foreground">Find sermons by topic, scripture, or keywords</p>
                </div>
                <div className="p-4 rounded-lg border text-center">
                  <Users className="w-8 h-8 mx-auto mb-3 text-green-600" />
                  <h4 className="font-medium mb-2">Member Questions</h4>
                  <p className="text-sm text-muted-foreground">Answer questions about church events and services</p>
                </div>
                <div className="p-4 rounded-lg border text-center">
                  <Calendar className="w-8 h-8 mx-auto mb-3 text-purple-600" />
                  <h4 className="font-medium mb-2">Schedule Assistance</h4>
                  <p className="text-sm text-muted-foreground">Provide information about upcoming events</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Settings */}
          <Card>
            <CardHeader>
              <CardTitle>AI Assistant Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Voice responses</label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Proactive suggestions</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Learning mode</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Anonymous interactions</label>
                    <Switch />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Response personality</label>
                    <Slider value={[70]} max={100} step={1} />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>Formal</span>
                      <span>Friendly</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Detail level</label>
                    <Slider value={[60]} max={100} step={1} />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>Brief</span>
                      <span>Detailed</span>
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