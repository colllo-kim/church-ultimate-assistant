import { useState } from "react";
import { HelpCircle, Book, Video, MessageCircle, Search, X, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

interface HelpArticle {
  id: string;
  title: string;
  description: string;
  category: string;
  content: string;
  tags: string[];
}

export function HelpSystem() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<HelpArticle | null>(null);

  const helpArticles: HelpArticle[] = [
    {
      id: "getting-started",
      title: "Getting Started with Church AI Assistant",
      description: "Learn the basics of using the Ultimate Church AI Assistant",
      category: "Getting Started",
      content: `
        <h3>Welcome to Church AI Assistant!</h3>
        <p>This comprehensive guide will help you get started with all the features.</p>
        
        <h4>Dashboard Overview</h4>
        <p>The dashboard provides a central view of your church activities, including:</p>
        <ul>
          <li>Attendance statistics and trends</li>
          <li>Upcoming events and schedules</li>
          <li>Recent activity and notifications</li>
          <li>Quick access to all modules</li>
        </ul>
        
        <h4>Navigation</h4>
        <p>Use the sidebar to access different modules:</p>
        <ul>
          <li><strong>Sermon Tools:</strong> AI-powered sermon preparation</li>
          <li><strong>Worship & Music:</strong> Song management and worship planning</li>
          <li><strong>Bible Study:</strong> Interactive scripture tools</li>
          <li><strong>Notes & Content:</strong> Organize your thoughts and content</li>
          <li><strong>Media & Engagement:</strong> Live streaming and social media</li>
          <li><strong>Administration:</strong> Member and event management</li>
          <li><strong>Ultimate Features:</strong> Advanced AI capabilities</li>
        </ul>
      `,
      tags: ["basics", "navigation", "dashboard"]
    },
    {
      id: "ai-sermon-tools",
      title: "Using AI Sermon Preparation Tools",
      description: "Generate sermon outlines, find relevant scriptures, and create engaging content",
      category: "Sermon Tools",
      content: `
        <h3>AI-Powered Sermon Preparation</h3>
        <p>Our AI tools help you create compelling sermons efficiently.</p>
        
        <h4>Sermon Outline Generation</h4>
        <p>To generate a sermon outline:</p>
        <ol>
          <li>Go to the Sermon Tools module</li>
          <li>Enter your topic or theme</li>
          <li>Select your target audience</li>
          <li>Choose sermon length</li>
          <li>Click "Generate Outline"</li>
        </ol>
        
        <h4>Scripture Suggestions</h4>
        <p>The AI will suggest relevant Bible passages based on your topic.</p>
        
        <h4>Illustration Ideas</h4>
        <p>Get creative illustration and story suggestions to enhance your message.</p>
      `,
      tags: ["ai", "sermon", "preparation", "outline"]
    },
    {
      id: "worship-planning",
      title: "Worship Service Planning",
      description: "Plan worship services, manage song libraries, and coordinate with your team",
      category: "Worship",
      content: `
        <h3>Worship Service Planning</h3>
        <p>Streamline your worship planning process with these tools.</p>
        
        <h4>Song Library Management</h4>
        <p>Organize your worship songs with:</p>
        <ul>
          <li>Lyrics and chord charts</li>
          <li>Keys and tempo information</li>
          <li>Tags and categories</li>
          <li>Usage history and popularity</li>
        </ul>
        
        <h4>Service Planning</h4>
        <p>Create complete service orders including:</p>
        <ul>
          <li>Song selections</li>
          <li>Transition notes</li>
          <li>Special elements</li>
          <li>Team assignments</li>
        </ul>
      `,
      tags: ["worship", "music", "planning", "songs"]
    },
    {
      id: "keyboard-shortcuts",
      title: "Keyboard Shortcuts",
      description: "Speed up your workflow with keyboard shortcuts",
      category: "Tips & Tricks",
      content: `
        <h3>Keyboard Shortcuts</h3>
        <p>Use these shortcuts to navigate faster:</p>
        
        <h4>Global Shortcuts</h4>
        <ul>
          <li><kbd>Cmd/Ctrl + K</kbd> - Open global search</li>
          <li><kbd>?</kbd> - Show keyboard shortcuts help</li>
        </ul>
        
        <h4>Module Navigation</h4>
        <ul>
          <li><kbd>Alt + 1</kbd> - Dashboard</li>
          <li><kbd>Alt + 2</kbd> - Sermon Tools</li>
          <li><kbd>Alt + 3</kbd> - Worship & Music</li>
          <li><kbd>Alt + 4</kbd> - Bible Study</li>
          <li><kbd>Alt + 5</kbd> - Notes & Content</li>
          <li><kbd>Alt + 6</kbd> - Media & Engagement</li>
          <li><kbd>Alt + 7</kbd> - Administration</li>
          <li><kbd>Alt + 8</kbd> - Ultimate Features</li>
        </ul>
      `,
      tags: ["shortcuts", "navigation", "productivity"]
    },
    {
      id: "troubleshooting",
      title: "Common Issues and Solutions",
      description: "Resolve common problems and troubleshoot issues",
      category: "Troubleshooting",
      content: `
        <h3>Troubleshooting Guide</h3>
        <p>Solutions to common issues you might encounter.</p>
        
        <h4>AI Features Not Working</h4>
        <p>If AI features are not responding:</p>
        <ol>
          <li>Check your internet connection</li>
          <li>Verify AI features are enabled in settings</li>
          <li>Try refreshing the page</li>
          <li>Contact support if issues persist</li>
        </ol>
        
        <h4>Data Not Syncing</h4>
        <p>If your data isn't syncing properly:</p>
        <ol>
          <li>Check your connection status</li>
          <li>Verify backup settings are enabled</li>
          <li>Try manual sync from settings</li>
        </ol>
        
        <h4>Performance Issues</h4>
        <p>To improve performance:</p>
        <ul>
          <li>Clear browser cache</li>
          <li>Close unnecessary tabs</li>
          <li>Update your browser</li>
          <li>Check available memory</li>
        </ul>
      `,
      tags: ["troubleshooting", "issues", "support"]
    }
  ];

  const categories = [...new Set(helpArticles.map(article => article.category))];

  const filteredArticles = helpArticles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const faqItems = [
    {
      question: "How do I reset my password?",
      answer: "Go to Settings > Security and click 'Change Password'. You'll receive an email with reset instructions."
    },
    {
      question: "Can I export my church data?",
      answer: "Yes! Go to Settings > Data Management and click 'Export Data'. Choose your preferred format (JSON, CSV, Excel, or PDF)."
    },
    {
      question: "How do I add team members?",
      answer: "Navigate to Administration > Team Management and click 'Add Member'. Set their permissions based on their role."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely! We use enterprise-grade encryption and security measures. Enable two-factor authentication for additional security."
    },
    {
      question: "How do I backup my data?",
      answer: "Enable automatic backups in Settings > Data Management. You can also perform manual backups anytime."
    },
    {
      question: "Can I customize the interface?",
      answer: "Yes! Switch between light/dark themes and adjust various display settings in Settings > Display."
    }
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="w-9 h-9 rounded-lg">
          <HelpCircle className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5" />
            Help & Support
          </DialogTitle>
          <DialogDescription>
            Find answers, tutorials, and get support for Church AI Assistant
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="articles" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="articles">Articles</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          <TabsContent value="articles" className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search help articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              {searchQuery && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSearchQuery("")}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="grid grid-cols-12 gap-4 h-96">
              <div className="col-span-4">
                <ScrollArea className="h-full">
                  <div className="space-y-2">
                    {categories.map(category => (
                      <div key={category} className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground px-2">
                          {category}
                        </p>
                        {filteredArticles
                          .filter(article => article.category === category)
                          .map(article => (
                            <Card
                              key={article.id}
                              className={`cursor-pointer transition-colors hover:bg-accent ${
                                selectedArticle?.id === article.id ? "bg-accent" : ""
                              }`}
                              onClick={() => setSelectedArticle(article)}
                            >
                              <CardContent className="p-3">
                                <h4 className="text-sm font-medium mb-1">
                                  {article.title}
                                </h4>
                                <p className="text-xs text-muted-foreground">
                                  {article.description}
                                </p>
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {article.tags.slice(0, 2).map(tag => (
                                    <Badge key={tag} variant="secondary" className="text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>

              <div className="col-span-8">
                <ScrollArea className="h-full">
                  {selectedArticle ? (
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h2 className="text-xl font-semibold mb-1">
                            {selectedArticle.title}
                          </h2>
                          <p className="text-sm text-muted-foreground">
                            {selectedArticle.description}
                          </p>
                        </div>
                        <Badge variant="outline">
                          {selectedArticle.category}
                        </Badge>
                      </div>
                      <div
                        className="prose prose-sm dark:prose-invert max-w-none"
                        dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
                      />
                      <div className="flex flex-wrap gap-1 mt-4">
                        {selectedArticle.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <div className="text-center">
                        <Book className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Select an article to read</p>
                      </div>
                    </div>
                  )}
                </ScrollArea>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="faq">
            <ScrollArea className="h-96">
              <Accordion type="single" collapsible className="space-y-2">
                {faqItems.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="videos">
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Video tutorials and walkthroughs to help you master Church AI Assistant
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Getting Started Guide", duration: "5:30", views: "1.2K" },
                  { title: "Sermon Preparation with AI", duration: "8:45", views: "856" },
                  { title: "Worship Planning Basics", duration: "6:15", views: "743" },
                  { title: "Advanced Analytics", duration: "12:20", views: "592" },
                ].map((video, index) => (
                  <Card key={index} className="cursor-pointer hover:bg-accent">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Video className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{video.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {video.duration} • {video.views} views
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="contact">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-6 text-center">
                    <MessageCircle className="w-8 h-8 mx-auto mb-3 text-primary" />
                    <h3 className="font-medium mb-2">Live Chat</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Get instant help from our support team
                    </p>
                    <Button size="sm" className="w-full">Start Chat</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <Book className="w-8 h-8 mx-auto mb-3 text-primary" />
                    <h3 className="font-medium mb-2">Documentation</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Comprehensive guides and API docs
                    </p>
                    <Button size="sm" variant="outline" className="w-full">
                      View Docs
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <HelpCircle className="w-8 h-8 mx-auto mb-3 text-primary" />
                    <h3 className="font-medium mb-2">Support Ticket</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Submit a detailed support request
                    </p>
                    <Button size="sm" variant="outline" className="w-full">
                      Create Ticket
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>
                    Reach out to us through any of these channels
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm font-medium">Email Support</p>
                    <p className="text-sm text-muted-foreground">support@churchai.com</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Phone Support</p>
                    <p className="text-sm text-muted-foreground">1-800-CHURCH-AI</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Business Hours</p>
                    <p className="text-sm text-muted-foreground">Monday - Friday, 9 AM - 6 PM EST</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}