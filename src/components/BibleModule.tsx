import { useState } from "react";
import { 
  Book, 
  Search, 
  BookOpen, 
  ExternalLink, 
  Globe, 
  Eye,
  Copy,
  Bookmark,
  RotateCcw,
  Zap,
  Languages,
  Filter,
  Star,
  Download,
  Volume2,
  Settings,
  History,
  ArrowUpDown
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";

export function BibleModule() {
  const [selectedVersion, setSelectedVersion] = useState("NIV");
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [searchQuery, setSearchQuery] = useState("");
  const [showVersionFilters, setShowVersionFilters] = useState(false);
  const [favoriteVersions, setFavoriteVersions] = useState(["NIV", "ESV", "KJV"]);
  const [selectedVersionsForComparison, setSelectedVersionsForComparison] = useState(["NIV", "ESV", "KJV"]);

  // Comprehensive Bible versions with multiple languages
  const bibleVersions = [
    // English Versions
    { code: "NIV", name: "New International Version", language: "English", type: "Modern", year: 2011, popular: true },
    { code: "ESV", name: "English Standard Version", language: "English", type: "Literal", year: 2001, popular: true },
    { code: "KJV", name: "King James Version", language: "English", type: "Traditional", year: 1611, popular: true },
    { code: "NLT", name: "New Living Translation", language: "English", type: "Dynamic", year: 2015, popular: true },
    { code: "NASB", name: "New American Standard Bible", language: "English", type: "Literal", year: 2020, popular: true },
    { code: "CSB", name: "Christian Standard Bible", language: "English", type: "Optimal", year: 2017, popular: false },
    { code: "NKJV", name: "New King James Version", language: "English", type: "Traditional", year: 1982, popular: false },
    { code: "NET", name: "New English Translation", language: "English", type: "Study", year: 2019, popular: false },
    { code: "HCSB", name: "Holman Christian Standard Bible", language: "English", type: "Optimal", year: 2004, popular: false },
    { code: "NASB95", name: "New American Standard Bible 1995", language: "English", type: "Literal", year: 1995, popular: false },
    { code: "RSV", name: "Revised Standard Version", language: "English", type: "Formal", year: 1952, popular: false },
    { code: "NRSV", name: "New Revised Standard Version", language: "English", type: "Inclusive", year: 1989, popular: false },
    { code: "AMP", name: "Amplified Bible", language: "English", type: "Explanatory", year: 2015, popular: false },
    { code: "MSG", name: "The Message", language: "English", type: "Paraphrase", year: 2002, popular: false },
    { code: "CEV", name: "Contemporary English Version", language: "English", type: "Simple", year: 1995, popular: false },
    { code: "GNT", name: "Good News Translation", language: "English", type: "Simple", year: 1992, popular: false },
    { code: "NCV", name: "New Century Version", language: "English", type: "Simple", year: 1991, popular: false },
    { code: "NIRV", name: "New International Reader's Version", language: "English", type: "Simple", year: 2014, popular: false },

    // Spanish Versions
    { code: "RVR60", name: "Reina-Valera 1960", language: "Spanish", type: "Traditional", year: 1960, popular: true },
    { code: "NVI", name: "Nueva Versión Internacional", language: "Spanish", type: "Modern", year: 1999, popular: true },
    { code: "LBLA", name: "La Biblia de las Américas", language: "Spanish", type: "Literal", year: 1997, popular: false },
    { code: "RVR95", name: "Reina-Valera 1995", language: "Spanish", type: "Traditional", year: 1995, popular: false },
    { code: "DHH", name: "Dios Habla Hoy", language: "Spanish", type: "Simple", year: 1996, popular: false },
    { code: "TLA", name: "Traducción en Lenguaje Actual", language: "Spanish", type: "Contemporary", year: 2000, popular: false },

    // French Versions
    { code: "LSG", name: "Louis Segond 1910", language: "French", type: "Traditional", year: 1910, popular: true },
    { code: "NEG79", name: "Nouvelle Edition de Genève 1979", language: "French", type: "Modern", year: 1979, popular: false },
    { code: "TOB", name: "Traduction Œcuménique de la Bible", language: "French", type: "Ecumenical", year: 2010, popular: false },
    { code: "BDS", name: "Bible du Semeur", language: "French", type: "Dynamic", year: 1999, popular: false },

    // German Versions
    { code: "LUT", name: "Luther Bibel 2017", language: "German", type: "Traditional", year: 2017, popular: true },
    { code: "ELB", name: "Elberfelder Bibel", language: "German", type: "Literal", year: 2006, popular: false },
    { code: "NGU", name: "Neue Genfer Übersetzung", language: "German", type: "Modern", year: 2011, popular: false },
    { code: "HFA", name: "Hoffnung für Alle", language: "German", type: "Contemporary", year: 2015, popular: false },

    // Portuguese Versions
    { code: "ARA", name: "Almeida Revista e Atualizada", language: "Portuguese", type: "Traditional", year: 1993, popular: true },
    { code: "NVI-PT", name: "Nova Versão Internacional", language: "Portuguese", type: "Modern", year: 2000, popular: true },
    { code: "ARC", name: "Almeida Revista e Corrigida", language: "Portuguese", type: "Traditional", year: 1995, popular: false },
    { code: "NTLH", name: "Nova Tradução na Linguagem de Hoje", language: "Portuguese", type: "Simple", year: 2000, popular: false },

    // Kiswahili Versions
    { code: "BSW", name: "Biblia Swahili", language: "Kiswahili", type: "Standard", year: 1996, popular: true },
    { code: "SUV", name: "Swahili Union Version", language: "Kiswahili", type: "Traditional", year: 1950, popular: true },
    { code: "SWA", name: "Kiswahili Contemporary Version", language: "Kiswahili", type: "Modern", year: 2005, popular: false },

    // Korean Versions
    { code: "KRV", name: "Korean Revised Version", language: "Korean", type: "Traditional", year: 1961, popular: true },
    { code: "NKRV", name: "New Korean Revised Version", language: "Korean", type: "Modern", year: 2001, popular: false },

    // Chinese Versions
    { code: "CUNPSS", name: "Chinese Union Version (Simplified)", language: "Chinese", type: "Traditional", year: 1919, popular: true },
    { code: "CUNPTS", name: "Chinese Union Version (Traditional)", language: "Chinese", type: "Traditional", year: 1919, popular: true },
    { code: "RCUVSS", name: "Revised Chinese Union Version (Simplified)", language: "Chinese", type: "Modern", year: 2010, popular: false },

    // Arabic Versions
    { code: "ALAB", name: "Arabic Life Application Bible", language: "Arabic", type: "Study", year: 2008, popular: true },
    { code: "NAV", name: "New Arabic Version", language: "Arabic", type: "Modern", year: 1988, popular: false },

    // Hebrew/Greek
    { code: "WLC", name: "Westminster Leningrad Codex", language: "Hebrew", type: "Original", year: 1008, popular: false },
    { code: "BGT", name: "Byzantine Greek Text", language: "Greek", type: "Original", year: 2018, popular: false },
    { code: "TR", name: "Textus Receptus", language: "Greek", type: "Original", year: 1550, popular: false },

    // Other Languages
    { code: "ITA", name: "Nuova Riveduta 2006", language: "Italian", type: "Modern", year: 2006, popular: true },
    { code: "RUS", name: "Russian Synodal Bible", language: "Russian", type: "Traditional", year: 1876, popular: true },
    { code: "DUT", name: "Herziene Statenvertaling", language: "Dutch", type: "Modern", year: 2010, popular: true },
    { code: "SWE", name: "Svenska Folkbibeln", language: "Swedish", type: "Modern", year: 1998, popular: false },
    { code: "NOR", name: "Norsk Bibel 1988", language: "Norwegian", type: "Modern", year: 1988, popular: false },
    { code: "FIN", name: "Raamattu 1992", language: "Finnish", type: "Modern", year: 1992, popular: false },
    { code: "HUN", name: "Magyar Biblia", language: "Hungarian", type: "Modern", year: 2005, popular: false },
    { code: "POL", name: "Biblia Warszawska", language: "Polish", type: "Modern", year: 1975, popular: false },
  ];

  // Enhanced language list
  const languages = [
    { code: "en", name: "English", flag: "🇺🇸", nativeName: "English" },
    { code: "sw", name: "Kiswahili", flag: "🇰🇪", nativeName: "Kiswahili" },
    { code: "es", name: "Spanish", flag: "🇪🇸", nativeName: "Español" },
    { code: "fr", name: "French", flag: "🇫🇷", nativeName: "Français" },
    { code: "de", name: "German", flag: "🇩🇪", nativeName: "Deutsch" },
    { code: "pt", name: "Portuguese", flag: "🇧🇷", nativeName: "Português" },
    { code: "ko", name: "Korean", flag: "🇰🇷", nativeName: "한국어" },
    { code: "zh", name: "Chinese", flag: "🇨🇳", nativeName: "中文" },
    { code: "ar", name: "Arabic", flag: "🇸🇦", nativeName: "العربية" },
    { code: "he", name: "Hebrew", flag: "🇮🇱", nativeName: "עברית" },
    { code: "el", name: "Greek", flag: "🇬🇷", nativeName: "Ελληνικά" },
    { code: "it", name: "Italian", flag: "🇮🇹", nativeName: "Italiano" },
    { code: "ru", name: "Russian", flag: "🇷🇺", nativeName: "Русский" },
    { code: "nl", name: "Dutch", flag: "🇳🇱", nativeName: "Nederlands" },
    { code: "sv", name: "Swedish", flag: "🇸🇪", nativeName: "Svenska" },
    { code: "no", name: "Norwegian", flag: "🇳🇴", nativeName: "Norsk" },
    { code: "fi", name: "Finnish", flag: "🇫🇮", nativeName: "Suomi" },
    { code: "hu", name: "Hungarian", flag: "🇭🇺", nativeName: "Magyar" },
    { code: "pl", name: "Polish", flag: "🇵🇱", nativeName: "Polski" },
  ];

  // Filter versions by language
  const getVersionsByLanguage = (language: string) => {
    if (language === "All Languages") return bibleVersions;
    return bibleVersions.filter(version => version.language === language);
  };

  const currentPassage = {
    reference: "John 3:16-17",
    version: selectedVersion,
    text: [
      "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
      "For God did not send his Son into the world to condemn the world, but to save the world through him."
    ]
  };

  // Sample passages in different languages
  const getPassageInLanguage = (language: string) => {
    const passages = {
      "English": "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
      "Kiswahili": "Kwa maana Mungu aliupenda ulimwengu hivi hata akamtoa Mwanawe wa pekee, ili kila mtu amwaminiye asipotee bali awe na uzima wa milele.",
      "Spanish": "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree no se pierda, sino que tenga vida eterna.",
      "French": "Car Dieu a tant aimé le monde qu'il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu'il ait la vie éternelle.",
      "German": "Denn so sehr hat Gott die Welt geliebt, dass er seinen eingeborenen Sohn gab, damit jeder, der an ihn glaubt, nicht verloren geht, sondern ewiges Leben hat.",
      "Portuguese": "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",
      "Arabic": "لأنه هكذا أحب الله العالم حتى بذل ابنه الوحيد، لكي لا يهلك كل من يؤمن به، بل تكون له الحياة الأبدية"
    };
    return passages[language] || passages["English"];
  };

  const crossReferences = [
    { reference: "Romans 5:8", text: "But God demonstrates his own love for us in this..." },
    { reference: "1 John 4:9", text: "This is how God showed his love among us..." },
    { reference: "Romans 8:32", text: "He who did not spare his own Son, but gave him up..." },
    { reference: "John 1:29", text: "The next day John saw Jesus coming toward him..." }
  ];

  const searchResults = [
    { reference: "John 3:16", text: "For God so loved the world that he gave...", relevance: 98 },
    { reference: "1 John 4:10", text: "This is love: not that we loved God...", relevance: 92 },
    { reference: "Romans 5:8", text: "But God demonstrates his own love...", relevance: 89 },
    { reference: "Ephesians 2:4-5", text: "But because of his great love for us...", relevance: 85 }
  ];

  const studyNotes = [
    {
      verse: "John 3:16",
      note: "The word 'world' (kosmos) refers to all of humanity, emphasizing God's universal love.",
      type: "Commentary"
    },
    {
      verse: "John 3:16", 
      note: "The Greek word for 'gave' (edoken) implies a voluntary, sacrificial gift.",
      type: "Greek"
    },
    {
      verse: "John 3:17",
      note: "This verse clarifies the purpose of Christ's first coming - salvation, not judgment.",
      type: "Theological"
    }
  ];

  const toggleFavoriteVersion = (versionCode: string) => {
    setFavoriteVersions(prev => 
      prev.includes(versionCode) 
        ? prev.filter(v => v !== versionCode)
        : [...prev, versionCode]
    );
  };

  const toggleVersionForComparison = (versionCode: string) => {
    setSelectedVersionsForComparison(prev => {
      if (prev.includes(versionCode)) {
        return prev.filter(v => v !== versionCode);
      } else if (prev.length < 5) { // Limit to 5 versions for comparison
        return [...prev, versionCode];
      }
      return prev;
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Bible Study Tools</h1>
          <p className="text-muted-foreground mt-1">
            Multi-version Bible with cross-references and live translation in {languages.length} languages
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Eye className="w-4 h-4 mr-2" />
            Display Mode
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Advanced Settings
          </Button>
          <Button>
            <Zap className="w-4 h-4 mr-2" />
            AI Study Assistant
          </Button>
        </div>
      </div>

      <Tabs defaultValue="reader" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="reader">Bible Reader</TabsTrigger>
          <TabsTrigger value="versions">Versions & Languages</TabsTrigger>
          <TabsTrigger value="search">Search & Study</TabsTrigger>
          <TabsTrigger value="compare">Version Compare</TabsTrigger>
          <TabsTrigger value="translate">Live Translation</TabsTrigger>
        </TabsList>

        <TabsContent value="reader" className="space-y-6">
          {/* Bible Reader Controls */}
          <div className="grid lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Reading Controls
                  <Button variant="ghost" size="sm" onClick={() => setShowVersionFilters(!showVersionFilters)}>
                    <Filter className="w-4 h-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Bible Version</label>
                  <Select value={selectedVersion} onValueChange={setSelectedVersion}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {favoriteVersions.length > 0 && (
                        <>
                          <div className="px-2 py-1 text-xs font-semibold text-muted-foreground">Favorites</div>
                          {bibleVersions.filter(version => favoriteVersions.includes(version.code)).map((version) => (
                            <SelectItem key={version.code} value={version.code}>
                              <div className="flex items-center gap-2">
                                <Star className="w-3 h-3 text-yellow-500" />
                                {version.code} - {version.name}
                                <Badge variant="outline" className="text-xs ml-auto">{version.language}</Badge>
                              </div>
                            </SelectItem>
                          ))}
                          <Separator className="my-2" />
                        </>
                      )}
                      <div className="px-2 py-1 text-xs font-semibold text-muted-foreground">All Versions</div>
                      {bibleVersions.map((version) => (
                        <SelectItem key={version.code} value={version.code}>
                          <div className="flex items-center gap-2">
                            {version.popular && <Badge variant="secondary" className="text-xs">Popular</Badge>}
                            {version.code} - {version.name}
                            <Badge variant="outline" className="text-xs ml-auto">{version.language}</Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Language</label>
                  <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All Languages">All Languages</SelectItem>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.name}>
                          <div className="flex items-center gap-2">
                            <span>{lang.flag}</span>
                            {lang.name}
                            <span className="text-xs text-muted-foreground">({lang.nativeName})</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Go to Passage</label>
                  <Input placeholder="e.g., John 3:16, Romans 8:28" />
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Navigate
                  </Button>
                  <Button variant="outline" size="icon">
                    <History className="w-4 h-4" />
                  </Button>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="audio" className="text-sm">Audio Reading</Label>
                    <Switch id="audio" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="parallel" className="text-sm">Parallel View</Label>
                    <Switch id="parallel" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="notes" className="text-sm">Show Study Notes</Label>
                    <Switch id="notes" defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Book className="w-5 h-5" />
                  {currentPassage.reference} ({currentPassage.version})
                  {bibleVersions.find(v => v.code === selectedVersion)?.language !== "English" && (
                    <Badge variant="secondary" className="text-xs">
                      {bibleVersions.find(v => v.code === selectedVersion)?.language}
                    </Badge>
                  )}
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Volume2 className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Copy className="w-3 h-3" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => toggleFavoriteVersion(selectedVersion)}
                  >
                    <Star className={`w-3 h-3 ${favoriteVersions.includes(selectedVersion) ? 'text-yellow-500 fill-yellow-500' : ''}`} />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-3 h-3" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentPassage.text.map((verse, index) => (
                    <p key={index} className="text-lg leading-relaxed">
                      <span className="inline-block w-6 text-sm text-muted-foreground">
                        {16 + index}
                      </span>
                      {verse}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cross References */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ExternalLink className="w-5 h-5" />
                Cross References
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {crossReferences.map((ref, index) => (
                  <div key={index} className="p-3 rounded-lg border hover:bg-accent cursor-pointer transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{ref.reference}</Badge>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">{ref.text}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Study Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Study Notes & Commentary</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-4">
                  {studyNotes.map((note, index) => (
                    <div key={index} className="p-4 rounded-lg border">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">{note.verse}</Badge>
                        <Badge variant="outline" className="text-xs">{note.type}</Badge>
                      </div>
                      <p className="text-sm">{note.note}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="versions" className="space-y-6">
          {/* Version Management */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Languages className="w-5 h-5" />
                  Available Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {languages.map((lang) => {
                    const versionCount = bibleVersions.filter(v => v.language === lang.name).length;
                    return (
                      <Button 
                        key={lang.code} 
                        variant={selectedLanguage === lang.name ? "default" : "outline"}
                        className="justify-start h-auto p-3"
                        onClick={() => setSelectedLanguage(lang.name)}
                      >
                        <div className="flex flex-col items-start gap-1 w-full">
                          <div className="flex items-center gap-2">
                            <span>{lang.flag}</span>
                            <span className="font-medium">{lang.name}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {versionCount} version{versionCount !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Favorite Versions
                  <Badge variant="secondary">{favoriteVersions.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-2">
                    {favoriteVersions.map((versionCode) => {
                      const version = bibleVersions.find(v => v.code === versionCode);
                      if (!version) return null;
                      return (
                        <div key={versionCode} className="flex items-center justify-between p-2 rounded border">
                          <div>
                            <span className="font-medium">{version.code}</span>
                            <span className="text-sm text-muted-foreground ml-2">{version.name}</span>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => toggleFavoriteVersion(versionCode)}
                          >
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Version Browser */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Bible Versions
                <div className="flex gap-2">
                  <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All Languages">All Languages</SelectItem>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.name}>
                          {lang.flag} {lang.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">
                    <ArrowUpDown className="w-4 h-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {getVersionsByLanguage(selectedLanguage).map((version) => (
                    <div key={version.code} className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-semibold">{version.code}</span>
                          <span className="text-sm">{version.name}</span>
                          {version.popular && <Badge variant="secondary" className="text-xs">Popular</Badge>}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>{version.language}</span>
                          <span>•</span>
                          <span>{version.type}</span>
                          <span>•</span>
                          <span>{version.year}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleFavoriteVersion(version.code)}
                        >
                          <Star className={`w-4 h-4 ${favoriteVersions.includes(version.code) ? 'text-yellow-500 fill-yellow-500' : ''}`} />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedVersion(version.code)}
                        >
                          Select
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="search" className="space-y-6">
          {/* Search Interface */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                Advanced Bible Search
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <Input 
                  placeholder="Search for verses, topics, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>

              <div className="flex gap-3">
                <Select value={selectedVersion}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {bibleVersions.map((version) => (
                      <SelectItem key={version.code} value={version.code}>
                        {version.code} ({version.language})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Zap className="w-4 h-4 mr-2" />
                  AI Search
                </Button>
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
                        <Badge variant="outline">{result.reference}</Badge>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <span>{result.relevance}% match</span>
                        </div>
                      </div>
                      <p className="text-sm">{result.text}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <BookOpen className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Topics */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Topic Search</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {["Love", "Faith", "Hope", "Peace", "Joy", "Grace", "Forgiveness", "Salvation"].map((topic) => (
                  <Button key={topic} variant="outline" className="text-sm">
                    {topic}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compare" className="space-y-6">
          {/* Version Selection for Comparison */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Select Versions to Compare
                <Badge variant="secondary">{selectedVersionsForComparison.length}/5</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {bibleVersions.slice(0, 20).map((version) => (
                  <div key={version.code} className="flex items-center space-x-2">
                    <Checkbox 
                      id={version.code}
                      checked={selectedVersionsForComparison.includes(version.code)}
                      onCheckedChange={() => toggleVersionForComparison(version.code)}
                      disabled={!selectedVersionsForComparison.includes(version.code) && selectedVersionsForComparison.length >= 5}
                    />
                    <Label htmlFor={version.code} className="text-sm cursor-pointer">
                      {version.code} ({version.language})
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Version Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Version Comparison - {currentPassage.reference}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {selectedVersionsForComparison.map((versionCode, index) => {
                  const version = bibleVersions.find(v => v.code === versionCode);
                  if (!version) return null;
                  
                  return (
                    <div key={version.code} className="p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{version.code}</Badge>
                          <span className="text-sm text-muted-foreground">{version.name}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">{version.language}</Badge>
                      </div>
                      <p className="text-sm leading-relaxed">
                        {getPassageInLanguage(version.language)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Key Differences */}
          <Card>
            <CardHeader>
              <CardTitle>Translation Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 rounded-lg border">
                  <h4 className="font-medium text-sm mb-1">"one and only" vs "only begotten"</h4>
                  <p className="text-sm text-muted-foreground">
                    Modern translations prefer "one and only" to capture the Greek "monogenes" meaning unique or one of a kind.
                  </p>
                </div>
                <div className="p-3 rounded-lg border">
                  <h4 className="font-medium text-sm mb-1">"believes" vs "believeth"</h4>
                  <p className="text-sm text-muted-foreground">
                    Contemporary vs traditional English verb forms, both conveying the same meaning of faith and trust.
                  </p>
                </div>
                <div className="p-3 rounded-lg border">
                  <h4 className="font-medium text-sm mb-1">Cross-linguistic Variations</h4>
                  <p className="text-sm text-muted-foreground">
                    Different languages may emphasize different aspects of the same truth due to linguistic and cultural contexts.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="translate" className="space-y-6">
          {/* Live Translation Controls */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Languages className="w-5 h-5" />
                  Live Translation Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Target Language</label>
                  <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.name}>
                          <div className="flex items-center gap-2">
                            <span>{lang.flag}</span>
                            {lang.name}
                            <span className="text-xs text-muted-foreground">({lang.nativeName})</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Button className="w-full">
                    <Globe className="w-4 h-4 mr-2" />
                    Start Live Translation
                  </Button>
                  <Button variant="outline" className="w-full">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset to Original
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Volume2 className="w-4 h-4 mr-2" />
                    Audio Translation
                  </Button>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="cultural" className="text-sm">Cultural Context</Label>
                    <Switch id="cultural" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="formal" className="text-sm">Formal Register</Label>
                    <Switch id="formal" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="notes" className="text-sm">Translation Notes</Label>
                    <Switch id="notes" defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Translation Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 rounded-lg border">
                    <Badge variant="outline" className="mb-2">Original (English)</Badge>
                    <p className="text-sm">{getPassageInLanguage("English")}</p>
                  </div>
                  <div className="p-3 rounded-lg border bg-accent">
                    <Badge variant="secondary" className="mb-2">{selectedLanguage} Translation</Badge>
                    <p className="text-sm" dir={selectedLanguage === "Arabic" ? "rtl" : "ltr"}>
                      {getPassageInLanguage(selectedLanguage)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Supported Languages */}
          <Card>
            <CardHeader>
              <CardTitle>Available Translation Languages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {languages.map((lang) => (
                  <Button 
                    key={lang.code} 
                    variant={selectedLanguage === lang.name ? "default" : "outline"}
                    className="justify-start h-auto p-3"
                    onClick={() => setSelectedLanguage(lang.name)}
                  >
                    <div className="flex flex-col items-start gap-1 w-full">
                      <div className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span className="font-medium">{lang.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{lang.nativeName}</span>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Translation Quality */}
          <Card>
            <CardHeader>
              <CardTitle>Translation Quality & Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg border">
                  <span className="text-sm">Translation Accuracy</span>
                  <Badge variant="secondary">95%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border">
                  <span className="text-sm">Cultural Context Preserved</span>
                  <Badge variant="secondary">92%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border">
                  <span className="text-sm">Theological Accuracy</span>
                  <Badge variant="secondary">98%</Badge>
                </div>
                {selectedLanguage === "Kiswahili" && (
                  <div className="p-3 rounded-lg border bg-blue-50 dark:bg-blue-950">
                    <h4 className="font-medium text-sm mb-2">Kiswahili Translation Notes</h4>
                    <p className="text-sm text-muted-foreground">
                      Kiswahili Bible translations emphasize communal understanding and oral tradition, 
                      making the text accessible to East African cultural contexts.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}