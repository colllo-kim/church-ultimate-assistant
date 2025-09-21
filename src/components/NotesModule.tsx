import { useState } from "react";
import { 
  FileText, 
  Download, 
  Search, 
  Calendar, 
  BookOpen,
  Edit,
  Share,
  Archive,
  Plus,
  Filter,
  Zap,
  Clock,
  Tag
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ScrollArea } from "./ui/scroll-area";

export function NotesModule() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSermon, setSelectedSermon] = useState("");

  const sermons = [
    {
      id: 1,
      title: "Faith in Uncertain Times",
      date: "2024-01-21",
      theme: "Faith",
      summary: "Exploring how to maintain faith when life becomes unpredictable...",
      outline: ["Introduction", "Understanding God's Plan", "Walking by Faith", "Finding Peace", "Conclusion"],
      scripture: ["Hebrews 11:1", "Romans 8:28", "Isaiah 41:10"],
      notes: "Great engagement from congregation. Consider expanding section on practical faith exercises.",
      status: "completed"
    },
    {
      id: 2,
      title: "The Power of Forgiveness",
      date: "2024-01-14", 
      theme: "Forgiveness",
      summary: "Understanding the transformative power of forgiveness in our lives...",
      outline: ["What is Forgiveness", "Biblical Foundation", "Practical Steps", "Living Forgiven"],
      scripture: ["Matthew 6:14-15", "Ephesians 4:32", "Colossians 3:13"],
      notes: "Consider adding more personal testimonies. Schedule follow-up small group discussions.",
      status: "completed"
    },
    {
      id: 3,
      title: "Love in Action",
      date: "2024-01-28",
      theme: "Love",
      summary: "How to live out God's love in practical ways...",
      outline: ["Introduction", "God's Love", "Loving Others", "Practical Application"],
      scripture: ["1 John 4:7-21", "Matthew 22:37-39"],
      notes: "Work in progress - need to develop practical examples section.",
      status: "draft"
    }
  ];

  const devotions = [
    {
      title: "Morning Reflections on Grace",
      date: "2024-01-21",
      content: "Grace is not just a theological concept but a daily reality...",
      scripture: "Ephesians 2:8-9",
      tags: ["Grace", "Morning", "Reflection"]
    },
    {
      title: "Evening Prayer for Peace",
      date: "2024-01-20", 
      content: "As we end this day, let us find peace in God's presence...",
      scripture: "Philippians 4:6-7",
      tags: ["Peace", "Evening", "Prayer"]
    }
  ];

  const searchResults = [
    { title: "Faith in Uncertain Times", type: "Sermon", date: "2024-01-21", relevance: 95 },
    { title: "Walking by Faith", type: "Outline", date: "2024-01-21", relevance: 92 },
    { title: "Morning Reflections on Grace", type: "Devotion", date: "2024-01-21", relevance: 88 }
  ];

  const generateAISummary = () => {
    return "This sermon explores the foundational concept of faith through biblical examples and practical applications. Key themes include trusting God in uncertainty, the relationship between faith and works, and finding peace through spiritual surrender. The message emphasizes that faith is not passive hope but active trust that transforms our daily decisions and relationships.";
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notes & Content Management</h1>
          <p className="text-muted-foreground mt-1">
            Organize sermons, generate summaries, and manage devotional content
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Content
          </Button>
        </div>
      </div>

      <Tabs defaultValue="sermons" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sermons">Sermon Library</TabsTrigger>
          <TabsTrigger value="generator">AI Summary Generator</TabsTrigger>
          <TabsTrigger value="devotions">Daily Devotions</TabsTrigger>
          <TabsTrigger value="search">Smart Search</TabsTrigger>
        </TabsList>

        <TabsContent value="sermons" className="space-y-6">
          {/* Sermon Library */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Sermon List */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Sermon Collection
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-3 h-3 mr-1" />
                    Filter
                  </Button>
                  <Select>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date">Date</SelectItem>
                      <SelectItem value="title">Title</SelectItem>
                      <SelectItem value="theme">Theme</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <div className="space-y-4">
                    {sermons.map((sermon) => (
                      <div 
                        key={sermon.id}
                        className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                          selectedSermon === sermon.id.toString() ? 'bg-accent border-primary' : 'hover:bg-accent'
                        }`}
                        onClick={() => setSelectedSermon(sermon.id.toString())}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-medium">{sermon.title}</h4>
                            <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                              <Calendar className="w-3 h-3" />
                              {sermon.date}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Badge variant={sermon.status === 'completed' ? 'default' : 'secondary'}>
                              {sermon.status}
                            </Badge>
                            <Badge variant="outline">{sermon.theme}</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{sermon.summary}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {sermon.scripture.map((verse, index) => (
                              <Badge key={index} variant="outline" className="text-xs">{verse}</Badge>
                            ))}
                          </div>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Share className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Sermon Details */}
            <Card>
              <CardHeader>
                <CardTitle>Sermon Details</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedSermon ? (
                  <div className="space-y-4">
                    {(() => {
                      const sermon = sermons.find(s => s.id.toString() === selectedSermon);
                      return sermon ? (
                        <>
                          <div>
                            <h4 className="font-medium mb-2">{sermon.title}</h4>
                            <p className="text-sm text-muted-foreground">{sermon.summary}</p>
                          </div>
                          
                          <div>
                            <h5 className="font-medium mb-2">Outline</h5>
                            <ul className="space-y-1">
                              {sermon.outline.map((point, index) => (
                                <li key={index} className="text-sm flex items-center gap-2">
                                  <span className="w-4 h-4 bg-primary/20 rounded-full flex items-center justify-center text-xs">
                                    {index + 1}
                                  </span>
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h5 className="font-medium mb-2">Scripture References</h5>
                            <div className="flex flex-wrap gap-1">
                              {sermon.scripture.map((verse, index) => (
                                <Badge key={index} variant="outline" className="text-xs">{verse}</Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium mb-2">Notes</h5>
                            <p className="text-sm text-muted-foreground">{sermon.notes}</p>
                          </div>

                          <div className="flex gap-2">
                            <Button size="sm" className="w-full">
                              <Edit className="w-3 h-3 mr-1" />
                              Edit
                            </Button>
                            <Button variant="outline" size="sm" className="w-full">
                              <Download className="w-3 h-3 mr-1" />
                              Export
                            </Button>
                          </div>
                        </>
                      ) : null;
                    })()}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    Select a sermon to view details
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="generator" className="space-y-6">
          {/* AI Summary Generator */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  AI Summary Generator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Sermon</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a sermon..." />
                    </SelectTrigger>
                    <SelectContent>
                      {sermons.map((sermon) => (
                        <SelectItem key={sermon.id} value={sermon.id.toString()}>
                          {sermon.title} - {sermon.date}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Summary Type</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose summary type..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="brief">Brief Overview</SelectItem>
                      <SelectItem value="detailed">Detailed Analysis</SelectItem>
                      <SelectItem value="outline">Structured Outline</SelectItem>
                      <SelectItem value="devotional">Devotional Format</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full">
                  <Zap className="w-4 h-4 mr-2" />
                  Generate AI Summary
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Generated Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg border bg-muted/50">
                    <p className="text-sm leading-relaxed">{generateAISummary()}</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="w-3 h-3 mr-1" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Download className="w-3 h-3 mr-1" />
                      Export
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Share className="w-3 h-3 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Export Options */}
          <Card>
            <CardHeader>
              <CardTitle>Export & Sharing Options</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <FileText className="w-6 h-6" />
                  <span className="text-sm">PDF Document</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <Share className="w-6 h-6" />
                  <span className="text-sm">Social Media</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <BookOpen className="w-6 h-6" />
                  <span className="text-sm">Study Guide</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="devotions" className="space-y-6">
          {/* Daily Devotions */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Daily Devotions</CardTitle>
                <Button size="sm">
                  <Plus className="w-3 h-3 mr-1" />
                  New Devotion
                </Button>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-80">
                  <div className="space-y-4">
                    {devotions.map((devotion, index) => (
                      <div key={index} className="p-4 rounded-lg border">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium">{devotion.title}</h4>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Share className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{devotion.content}</p>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{devotion.scripture}</Badge>
                          <div className="flex gap-1">
                            {devotion.tags.map((tag, tagIndex) => (
                              <Badge key={tagIndex} variant="secondary" className="text-xs">{tag}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Devotion Editor</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Devotion title..." />
                <Input placeholder="Scripture reference..." />
                <Textarea 
                  placeholder="Write your devotion content here..."
                  className="min-h-32"
                />
                <Input placeholder="Tags (comma separated)..." />
                
                <div className="flex gap-2">
                  <Button className="flex-1">Save Draft</Button>
                  <Button variant="outline" className="flex-1">
                    <Zap className="w-3 h-3 mr-1" />
                    AI Enhance
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Devotion Calendar */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Devotion Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2 text-center">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                  <div key={day} className="font-medium text-sm p-2">{day}</div>
                ))}
                {Array.from({length: 21}, (_, i) => (
                  <div key={i} className={`p-2 border rounded text-sm ${i === 13 ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}>
                    {i + 1}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="search" className="space-y-6">
          {/* Smart Search */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                Smart Content Search
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <Input 
                  placeholder="Search sermons, themes, keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button variant="outline">
                  <Zap className="w-4 h-4 mr-2" />
                  AI Search
                </Button>
              </div>

              <div className="flex gap-2">
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Content</SelectItem>
                    <SelectItem value="sermons">Sermons</SelectItem>
                    <SelectItem value="devotions">Devotions</SelectItem>
                    <SelectItem value="notes">Notes</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Date" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="year">This Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Search Results */}
          <Card>
            <CardHeader>
              <CardTitle>Search Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {searchResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent cursor-pointer">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{result.title}</h4>
                        <Badge variant="outline" className="text-xs">{result.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {result.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{result.relevance}% match</Badge>
                      <Button variant="ghost" size="sm">
                        <BookOpen className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Tags */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Tag className="w-5 h-5" />
                Popular Tags
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["Faith", "Love", "Hope", "Grace", "Forgiveness", "Prayer", "Worship", "Service", "Community", "Peace"].map((tag) => (
                  <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-accent">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}