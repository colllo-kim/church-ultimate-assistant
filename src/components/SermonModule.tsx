import { useState } from "react";
import { 
  BookOpen, 
  Lightbulb, 
  Users, 
  QrCode, 
  BarChart3, 
  MessageCircle,
  Send,
  Eye,
  Heart,
  ThumbsUp,
  Zap
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export function SermonModule() {
  const [sermonTopic, setSermonTopic] = useState("");
  const [pollQuestion, setPollQuestion] = useState("");

  const aiSuggestions = [
    {
      type: "Theme",
      content: "Faith in Times of Uncertainty",
      verses: ["Hebrews 11:1", "Romans 8:28", "Isaiah 41:10"]
    },
    {
      type: "Outline",
      content: "1. Understanding God's Plan\n2. Walking by Faith\n3. Finding Peace in Uncertainty",
      verses: ["Jeremiah 29:11", "2 Corinthians 5:7", "Philippians 4:7"]
    },
    {
      type: "Opening",
      content: "Have you ever felt like you're walking through a fog, unable to see what's ahead?",
      verses: ["Psalm 23:4"]
    }
  ];

  const congregationData = {
    connected: 187,
    engagement: 78,
    polls: [
      { question: "How has this message impacted you?", responses: 124 },
      { question: "What's your biggest takeaway?", responses: 98 }
    ]
  };

  const liveEngagement = [
    { action: "❤️ Heart reaction", user: "Sarah M.", time: "just now" },
    { action: "🙏 Prayer emoji", user: "Michael T.", time: "2s ago" },
    { action: "✨ Amen reaction", user: "Pastor Lisa", time: "5s ago" },
    { action: "📖 Note taken", user: "David K.", time: "8s ago" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sermon & Preaching Tools</h1>
          <p className="text-muted-foreground mt-1">
            AI-powered sermon preparation and congregation engagement
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button>
            <Send className="w-4 h-4 mr-2" />
            Start Live
          </Button>
        </div>
      </div>

      <Tabs defaultValue="preparation" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="preparation">AI Preparation</TabsTrigger>
          <TabsTrigger value="congregation">Congregation Mode</TabsTrigger>
          <TabsTrigger value="analytics">Live Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="preparation" className="space-y-6">
          {/* AI Sermon Assistant */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  AI Preacher Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label htmlFor="topic" className="block text-sm font-medium mb-2">
                    Enter your sermon topic or theme
                  </label>
                  <Input
                    id="topic"
                    placeholder="e.g., Faith, Hope, Love, Forgiveness..."
                    value={sermonTopic}
                    onChange={(e) => setSermonTopic(e.target.value)}
                  />
                </div>
                <Button className="w-full">
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Generate AI Suggestions
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Scripture Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["John 3:16", "Romans 8:28", "Philippians 4:13", "Psalm 23:1"].map((verse, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                      <span className="font-medium">{verse}</span>
                      <Button size="sm" variant="outline">Add</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Generated Content */}
          <div className="grid gap-6">
            {aiSuggestions.map((suggestion, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{suggestion.type} Suggestion</CardTitle>
                    <Badge variant="secondary">AI Generated</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="whitespace-pre-line">{suggestion.content}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">Related Verses:</p>
                      <div className="flex flex-wrap gap-2">
                        {suggestion.verses.map((verse, vIndex) => (
                          <Badge key={vIndex} variant="outline">{verse}</Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <ThumbsUp className="w-3 h-3 mr-1" />
                        Use This
                      </Button>
                      <Button variant="outline" size="sm">Refine</Button>
                      <Button variant="outline" size="sm">Generate More</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="congregation" className="space-y-6">
          {/* Congregation Connection */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="w-5 h-5" />
                  Congregation Access
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="w-32 h-32 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <QrCode className="w-16 h-16 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Scan to Join Live Sermon</p>
                  <p className="text-sm text-muted-foreground">gracechurch.live/join</p>
                  <p className="text-sm text-muted-foreground">Access Code: GRACE2024</p>
                </div>
                <Button className="w-full">
                  <Users className="w-4 h-4 mr-2" />
                  {congregationData.connected} Connected
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Live Engagement Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label htmlFor="poll" className="block text-sm font-medium mb-2">
                    Quick Poll Question
                  </label>
                  <Input
                    id="poll"
                    placeholder="Ask your congregation..."
                    value={pollQuestion}
                    onChange={(e) => setPollQuestion(e.target.value)}
                  />
                </div>
                <Button className="w-full">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Send Live Poll
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" size="sm">Prayer Request</Button>
                  <Button variant="outline" size="sm">Q&A Mode</Button>
                  <Button variant="outline" size="sm">Scripture Quiz</Button>
                  <Button variant="outline" size="sm">Feedback</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Live Activity Feed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Live Congregation Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {liveEngagement.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">{activity.action}</span>
                      <span className="text-sm text-muted-foreground">by {activity.user}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Real-time Analytics */}
          <div className="grid lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Engagement Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-primary">{congregationData.engagement}%</div>
                  <Progress value={congregationData.engagement} className="w-full" />
                  <p className="text-sm text-muted-foreground">Above average</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Active Participants</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-primary">{congregationData.connected}</div>
                  <p className="text-sm text-muted-foreground">Connected devices</p>
                  <Badge variant="secondary">+12 in last 5 min</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Poll Responses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {congregationData.polls.map((poll, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm">
                        <span className="truncate">{poll.question}</span>
                        <span>{poll.responses}</span>
                      </div>
                      <Progress value={(poll.responses / congregationData.connected) * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Analytics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Sermon Impact Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-blue-600">89%</div>
                  <div className="text-sm text-muted-foreground">Attention Rate</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-green-600">156</div>
                  <div className="text-sm text-muted-foreground">Notes Taken</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-purple-600">42</div>
                  <div className="text-sm text-muted-foreground">Prayer Requests</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-orange-600">98%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}