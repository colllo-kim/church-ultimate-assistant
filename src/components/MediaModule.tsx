import { useState } from "react";
import { 
  Camera, 
  Video, 
  Wifi, 
  Share2, 
  Download, 
  Play,
  Pause,
  Square,
  Mic,
  Monitor,
  Users,
  Eye,
  Settings,
  Zap,
  Globe,
  Scissors,
  Upload
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";

export function MediaModule() {
  const [isLive, setIsLive] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [viewerCount, setViewerCount] = useState(247);

  const socialPlatforms = [
    { name: "YouTube", connected: true, viewers: 156, color: "bg-red-500" },
    { name: "Facebook", connected: true, viewers: 89, color: "bg-blue-600" },
    { name: "Instagram", connected: false, viewers: 0, color: "bg-pink-500" },
    { name: "TikTok", connected: false, viewers: 0, color: "bg-black" },
  ];

  const recentClips = [
    {
      title: "Faith Sermon Highlight",
      duration: "0:45",
      views: 1240,
      platform: "YouTube",
      status: "published"
    },
    {
      title: "Prayer Moment",
      duration: "1:20", 
      views: 890,
      platform: "Facebook",
      status: "published"
    },
    {
      title: "Worship Song - Amazing Grace",
      duration: "2:15",
      views: 2100,
      platform: "Instagram",
      status: "scheduled"
    }
  ];

  const streamMetrics = {
    bitrate: "3500 kbps",
    fps: "30 fps",
    resolution: "1920x1080",
    latency: "2.3s",
    quality: "Excellent"
  };

  const engagementData = [
    { time: "0:00", scripture: "John 3:16", lyrics: "How Great Thou Art - Verse 1" },
    { time: "5:30", scripture: "Romans 8:28", lyrics: "How Great Thou Art - Chorus" },
    { time: "12:15", scripture: "Isaiah 41:10", lyrics: "Amazing Grace - Verse 1" },
    { time: "18:45", scripture: "Philippians 4:13", lyrics: "Amazing Grace - Chorus" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Media & Engagement Hub</h1>
          <p className="text-muted-foreground mt-1">
            Live streaming, social media automation, and AR/VR experiences
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Stream Settings
          </Button>
          <Button 
            className={isLive ? "bg-red-500 hover:bg-red-600" : ""}
            onClick={() => setIsLive(!isLive)}
          >
            <Wifi className="w-4 h-4 mr-2" />
            {isLive ? "End Stream" : "Go Live"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="livestream" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="livestream">Live Streaming</TabsTrigger>
          <TabsTrigger value="social">Social Media</TabsTrigger>
          <TabsTrigger value="clips">Content Clips</TabsTrigger>
          <TabsTrigger value="arvr">AR/VR Visualization</TabsTrigger>
        </TabsList>

        <TabsContent value="livestream" className="space-y-6">
          {/* Live Stream Control */}
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-5 h-5" />
                  Live Stream Control
                  {isLive && <Badge className="bg-red-500">LIVE</Badge>}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Stream Preview */}
                  <div className="aspect-video bg-black rounded-lg flex items-center justify-center relative">
                    <div className="text-white text-center">
                      <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm opacity-75">Live Stream Preview</p>
                      {isLive && (
                        <div className="absolute top-4 left-4 flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                          <span className="text-sm font-medium">LIVE</span>
                        </div>
                      )}
                      {isLive && (
                        <div className="absolute top-4 right-4 bg-black/50 px-2 py-1 rounded">
                          <span className="text-sm">{viewerCount} viewers</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Stream Controls */}
                  <div className="flex items-center justify-center gap-4">
                    <Button 
                      variant="outline" 
                      size="icon"
                      className={isRecording ? "bg-red-100 border-red-300" : ""}
                      onClick={() => setIsRecording(!isRecording)}
                    >
                      {isRecording ? <Square className="w-4 h-4 text-red-600" /> : <Video className="w-4 h-4" />}
                    </Button>
                    <Button 
                      size="icon" 
                      className={isLive ? "bg-red-500 hover:bg-red-600" : ""}
                      onClick={() => setIsLive(!isLive)}
                    >
                      {isLive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                    <Button variant="outline" size="icon">
                      <Mic className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Monitor className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Stream Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{viewerCount}</div>
                  <p className="text-sm text-muted-foreground">Current Viewers</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Quality</span>
                    <Badge variant="secondary">{streamMetrics.quality}</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Resolution</span>
                    <span className="text-muted-foreground">{streamMetrics.resolution}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Bitrate</span>
                    <span className="text-muted-foreground">{streamMetrics.bitrate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Latency</span>
                    <span className="text-muted-foreground">{streamMetrics.latency}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Stream Health</span>
                    <span>92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Platform Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Multi-Platform Broadcasting
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {socialPlatforms.map((platform, index) => (
                  <div key={index} className="p-4 rounded-lg border">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${platform.color}`}></div>
                        <span className="font-medium">{platform.name}</span>
                      </div>
                      <Switch checked={platform.connected} />
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{platform.viewers}</div>
                      <div className="text-xs text-muted-foreground">viewers</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Synced Content Display */}
          <Card>
            <CardHeader>
              <CardTitle>Synchronized Content Display</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {engagementData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-4">
                      <Badge variant="outline">{item.time}</Badge>
                      <div>
                        <p className="font-medium text-sm">{item.scripture}</p>
                        <p className="text-xs text-muted-foreground">{item.lyrics}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Play className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-6">
          {/* Social Media Automation */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Social Media Automation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Auto-post sermon highlights</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Generate weekly recaps</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Share prayer requests</label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Post scripture quotes</label>
                    <Switch defaultChecked />
                  </div>
                </div>

                <Button className="w-full">
                  <Zap className="w-4 h-4 mr-2" />
                  Configure AI Posting
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Scheduled Posts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg border">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">Facebook</Badge>
                      <span className="text-xs text-muted-foreground">Today, 2:00 PM</span>
                    </div>
                    <p className="text-sm">"Join us for Sunday service as we explore faith in uncertain times..."</p>
                  </div>
                  <div className="p-3 rounded-lg border">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">Instagram</Badge>
                      <span className="text-xs text-muted-foreground">Tomorrow, 10:00 AM</span>
                    </div>
                    <p className="text-sm">"Weekly reflection: How has God shown you grace this week? #GraceChurch"</p>
                  </div>
                  <div className="p-3 rounded-lg border">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">YouTube</Badge>
                      <span className="text-xs text-muted-foreground">Sunday, 11:30 AM</span>
                    </div>
                    <p className="text-sm">"Sermon highlight reel from today's service - automatically generated"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Engagement Analytics */}
          <Card>
            <CardHeader>
              <CardTitle>Social Media Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-blue-600">2.4K</div>
                  <div className="text-sm text-muted-foreground">Total Reach</div>
                  <div className="text-xs text-green-600">+15% this week</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-green-600">89%</div>
                  <div className="text-sm text-muted-foreground">Engagement Rate</div>
                  <div className="text-xs text-green-600">+8% this week</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-purple-600">156</div>
                  <div className="text-sm text-muted-foreground">New Followers</div>
                  <div className="text-xs text-green-600">+23% this week</div>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <div className="text-2xl font-bold text-orange-600">45</div>
                  <div className="text-sm text-muted-foreground">Shares/Reposts</div>
                  <div className="text-xs text-green-600">+12% this week</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clips" className="space-y-6">
          {/* Content Clipping */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scissors className="w-5 h-5" />
                  AI Content Clipping
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Video className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Select source video</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Video
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Zap className="w-4 h-4 mr-2" />
                    Auto-Generate Clips
                  </Button>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Clip Length</label>
                  <Slider value={[60]} max={180} min={15} step={15} />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>15s</span>
                    <span>60s</span>
                    <span>180s</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Clips</CardTitle>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentClips.map((clip, index) => (
                    <div key={index} className="p-3 rounded-lg border">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">{clip.title}</h4>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Play className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{clip.duration}</span>
                        <Badge variant="outline">{clip.platform}</Badge>
                        <span>{clip.views.toLocaleString()} views</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Clip Templates */}
          <Card>
            <CardHeader>
              <CardTitle>Clip Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg border text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <Play className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-medium mb-2">Sermon Highlight</h4>
                  <p className="text-sm text-muted-foreground">Key sermon moments with scripture overlay</p>
                </div>
                <div className="p-4 rounded-lg border text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-medium mb-2">Worship Moments</h4>
                  <p className="text-sm text-muted-foreground">Worship highlights with lyrics display</p>
                </div>
                <div className="p-4 rounded-lg border text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <Share2 className="w-6 h-6 text-purple-600" />
                  </div>
                  <h4 className="font-medium mb-2">Social Snippet</h4>
                  <p className="text-sm text-muted-foreground">Short inspirational moments for social media</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="arvr" className="space-y-6">
          {/* AR/VR Visualization */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="w-5 h-5" />
                  AR Scripture Visualization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/50 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Eye className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-medium">AR Scripture Display</p>
                    <p className="text-sm text-muted-foreground">Interactive 3D scripture visualization</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline">
                    Enable AR Mode
                  </Button>
                  <Button variant="outline">
                    Configure Display
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>VR Immersive Experience</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/50 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Globe className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-medium">VR Chapel Experience</p>
                    <p className="text-sm text-muted-foreground">Virtual reality worship environment</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline">
                    Launch VR
                  </Button>
                  <Button variant="outline">
                    Room Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Immersive Features */}
          <Card>
            <CardHeader>
              <CardTitle>Immersive Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg border">
                  <h4 className="font-medium mb-2">3D Scripture Animation</h4>
                  <p className="text-sm text-muted-foreground mb-3">Animated Bible verses with visual effects</p>
                  <Switch />
                </div>
                <div className="p-4 rounded-lg border">
                  <h4 className="font-medium mb-2">Virtual Baptism</h4>
                  <p className="text-sm text-muted-foreground mb-3">Immersive baptism ceremony experience</p>
                  <Switch />
                </div>
                <div className="p-4 rounded-lg border">
                  <h4 className="font-medium mb-2">Prayer Garden VR</h4>
                  <p className="text-sm text-muted-foreground mb-3">Virtual prayer and meditation space</p>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Environment Controls */}
          <Card>
            <CardHeader>
              <CardTitle>Environment Controls</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Lighting Intensity</label>
                    <Slider value={[75]} max={100} step={1} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Audio Immersion</label>
                    <Slider value={[60]} max={100} step={1} />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Visual Effects</label>
                    <Slider value={[80]} max={100} step={1} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Interaction Level</label>
                    <Slider value={[90]} max={100} step={1} />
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