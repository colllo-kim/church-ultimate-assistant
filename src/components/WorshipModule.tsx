import { useState } from "react";
import { 
  Music, 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack,
  Volume2,
  Lightbulb,
  Mic,
  Guitar,
  Piano,
  Circle,
  Shuffle,
  Repeat,
  Eye,
  Settings,
  Zap
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Slider } from "./ui/slider";
import { Switch } from "./ui/switch";

export function WorshipModule() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);
  const [volume, setVolume] = useState([75]);

  const playlist = [
    {
      title: "How Great Thou Art",
      artist: "Worship Team",
      duration: "4:32",
      key: "G Major",
      tempo: "72 BPM",
      theme: "Praise"
    },
    {
      title: "Amazing Grace",
      artist: "Choir",
      duration: "5:15",
      key: "D Major", 
      tempo: "80 BPM",
      theme: "Grace"
    },
    {
      title: "Blessed Be Your Name",
      artist: "Worship Team",
      duration: "4:45",
      key: "A Major",
      tempo: "85 BPM",
      theme: "Devotion"
    }
  ];

  const instruments = [
    { name: "Piano", active: true, volume: 80, icon: Piano },
    { name: "Guitar", active: true, volume: 70, icon: Guitar },
    { name: "Drums", active: true, volume: 60, icon: Circle },
    { name: "Vocals", active: true, volume: 90, icon: Mic },
  ];

  const lightingScenes = [
    { name: "Worship", color: "bg-blue-500", active: false },
    { name: "Prayer", color: "bg-purple-500", active: true },
    { name: "Celebration", color: "bg-yellow-500", active: false },
    { name: "Reflection", color: "bg-green-500", active: false },
  ];

  const currentLyrics = [
    "How great Thou art, how great Thou art",
    "Then sings my soul, my Saviour God, to Thee",
    "How great Thou art, how great Thou art",
    ""
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Worship & Music Control</h1>
          <p className="text-muted-foreground mt-1">
            Complete worship experience management
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Eye className="w-4 h-4 mr-2" />
            Preview Display
          </Button>
          <Button>
            <Zap className="w-4 h-4 mr-2" />
            Go Live
          </Button>
        </div>
      </div>

      <Tabs defaultValue="player" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="player">Music Player</TabsTrigger>
          <TabsTrigger value="lyrics">Lyrics Sync</TabsTrigger>
          <TabsTrigger value="instruments">Instruments</TabsTrigger>
          <TabsTrigger value="lighting">Lighting & Effects</TabsTrigger>
        </TabsList>

        <TabsContent value="player" className="space-y-6">
          {/* Main Player Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Music className="w-5 h-5" />
                Now Playing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Current Song Info */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Music className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{playlist[currentSong].title}</h3>
                    <p className="text-sm text-muted-foreground">{playlist[currentSong].artist}</p>
                    <div className="flex gap-4 text-xs text-muted-foreground mt-1">
                      <span>{playlist[currentSong].key}</span>
                      <span>{playlist[currentSong].tempo}</span>
                      <Badge variant="outline" className="text-xs">{playlist[currentSong].theme}</Badge>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">{playlist[currentSong].duration}</div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <Progress value={35} className="w-full" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>1:35</span>
                    <span>{playlist[currentSong].duration}</span>
                  </div>
                </div>

                {/* Player Controls */}
                <div className="flex items-center justify-center gap-4">
                  <Button variant="outline" size="icon">
                    <Shuffle className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <SkipBack className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="icon" 
                    className="w-12 h-12"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </Button>
                  <Button variant="outline" size="icon">
                    <SkipForward className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Repeat className="w-4 h-4" />
                  </Button>
                </div>

                {/* Volume Control */}
                <div className="flex items-center gap-3">
                  <Volume2 className="w-4 h-4" />
                  <Slider
                    value={volume}
                    onValueChange={setVolume}
                    max={100}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-sm w-8">{volume[0]}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Playlist */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Worship Playlist</CardTitle>
              <Button variant="outline" size="sm">
                <Lightbulb className="w-4 h-4 mr-2" />
                AI Suggestions
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {playlist.map((song, index) => (
                  <div 
                    key={index}
                    className={`flex items-center gap-4 p-3 rounded-lg border cursor-pointer transition-colors ${
                      index === currentSong ? 'bg-primary/10 border-primary' : 'hover:bg-accent'
                    }`}
                    onClick={() => setCurrentSong(index)}
                  >
                    <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
                      {index === currentSong && isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{song.title}</p>
                      <p className="text-sm text-muted-foreground">{song.artist}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-xs mb-1">{song.theme}</Badge>
                      <p className="text-xs text-muted-foreground">{song.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lyrics" className="space-y-6">
          {/* Lyrics Display */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Lyrics Display</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-black text-white p-8 rounded-lg text-center space-y-2 min-h-48 flex flex-col justify-center">
                  {currentLyrics.map((line, index) => (
                    <p key={index} className={`text-lg ${index === 1 ? 'text-yellow-400 font-semibold' : ''}`}>
                      {line}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lyrics Control</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">Previous Verse</Button>
                  <Button className="flex-1">Next Verse</Button>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Auto-advance</label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Karaoke Mode</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Background Effects</label>
                    <Switch />
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <Settings className="w-4 h-4 mr-2" />
                  Font & Display Settings
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Lyrics Queue */}
          <Card>
            <CardHeader>
              <CardTitle>Lyrics Queue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  "Verse 1: How great Thou art...",
                  "Chorus: Then sings my soul...",
                  "Verse 2: When through the woods...", 
                  "Chorus: Then sings my soul...",
                  "Bridge: And when I think..."
                ].map((verse, index) => (
                  <div key={index} className={`p-3 rounded border ${index === 1 ? 'bg-primary/10 border-primary' : ''}`}>
                    <span className="text-sm">{verse}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="instruments" className="space-y-6">
          {/* Instrument Dashboard */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {instruments.map((instrument, index) => {
              const Icon = instrument.icon;
              return (
                <Card key={index}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Icon className="w-5 h-5" />
                      {instrument.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Active</span>
                      <Switch checked={instrument.active} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Volume</span>
                        <span>{instrument.volume}%</span>
                      </div>
                      <Slider 
                        value={[instrument.volume]} 
                        max={100} 
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      Effects
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Master Controls */}
          <Card>
            <CardHeader>
              <CardTitle>Master Audio Controls</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium">Master Volume</label>
                  <Slider value={[85]} max={100} step={1} />
                  <p className="text-xs text-muted-foreground">85%</p>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium">Reverb</label>
                  <Slider value={[30]} max={100} step={1} />
                  <p className="text-xs text-muted-foreground">30%</p>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium">Compressor</label>
                  <Slider value={[60]} max={100} step={1} />
                  <p className="text-xs text-muted-foreground">60%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lighting" className="space-y-6">
          {/* Lighting Control */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Lighting Scenes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {lightingScenes.map((scene, index) => (
                    <Button
                      key={index}
                      variant={scene.active ? "default" : "outline"}
                      className="flex items-center gap-2 h-12"
                    >
                      <div className={`w-4 h-4 rounded-full ${scene.color}`}></div>
                      {scene.name}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Effects Control</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Fog Machine</label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Spotlight</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Color Cycling</label>
                    <Switch />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Brightness</label>
                  <Slider value={[75]} max={100} step={1} />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Synchronized Effects */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Sermon-Synchronized Lighting
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg border">
                  <h4 className="font-medium mb-2">Opening Prayer</h4>
                  <p className="text-sm text-muted-foreground mb-3">Soft blue, gentle fade</p>
                  <Button variant="outline" size="sm" className="w-full">Configure</Button>
                </div>
                <div className="p-4 rounded-lg border">
                  <h4 className="font-medium mb-2">Worship Time</h4>
                  <p className="text-sm text-muted-foreground mb-3">Warm white, rhythmic pulse</p>
                  <Button variant="outline" size="sm" className="w-full">Configure</Button>
                </div>
                <div className="p-4 rounded-lg border">
                  <h4 className="font-medium mb-2">Sermon Climax</h4>
                  <p className="text-sm text-muted-foreground mb-3">Bright spotlight, focused</p>
                  <Button variant="outline" size="sm" className="w-full">Configure</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}