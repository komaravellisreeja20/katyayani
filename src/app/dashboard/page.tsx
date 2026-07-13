"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Play, Search, Heart, Bookmark, ArrowRight, ArrowLeft,
  ChevronDown, LayoutGrid, Music, User, Video, Compass, History,
  TrendingUp, Download, Settings, BarChart2, Upload, Plus, FileText,
  DollarSign, Eye, ThumbsUp, Users, Bell, Moon, Sun, Layers, Image,
  Flame, QrCode, Share2, Copy, MessageSquare, Folder, FolderPlus, MapPin,
  SlidersHorizontal, Globe, Building, CreditCard, CheckCircle2, Award,
  AlertTriangle, Trash2, X, PlusCircle, Check
} from "lucide-react";
import { TEMPLATES, CATEGORIES, COLLAGE_TEMPLATES, REFERRAL_HISTORY, NOTIFICATIONS, COLLECTIONS_PRESETS } from "@/data/mockData";

// Add remaining SCRL collage styles to reach the 13 requested types
const ALL_13_COLLAGES = [
  ...COLLAGE_TEMPLATES,
  { id: "col-7", name: "Vintage Film Grain", type: "Vintage", aspectRatio: "3:4", frames: 3, previewClass: "bg-[#2c2421] border-x border-amber-900/20 shadow-inner" },
  { id: "col-8", name: "High-End Luxury Editorial", type: "Luxury", aspectRatio: "4:5", frames: 2, previewClass: "bg-stone-900 border border-amber-500/10 text-amber-500/80 font-playfair" },
  { id: "col-9", name: "Modern Minimal Portrait", type: "Minimal", aspectRatio: "9:16", frames: 4, previewClass: "bg-neutral-950 border border-white/5" },
  { id: "col-10", name: "Aesthetic Editorial Spread", type: "Editorial", aspectRatio: "16:9", frames: 5, previewClass: "bg-neutral-800 border-y-2 border-dashed border-gray-600" },
  { id: "col-11", name: "Wanderlust Travel Journal", type: "Travel Journal", aspectRatio: "9:16", frames: 6, previewClass: "bg-[#e5e5f7] opacity-80 bg-[radial-gradient(#444cf7_0.5px,_#e5e5f7_0.5px)] bg-[size:10px_10px]" },
  { id: "col-12", name: "Dynamic Creative Shapes", type: "Creative Shapes", aspectRatio: "1:1", frames: 7, previewClass: "bg-gradient-to-tr from-brand-purple/20 to-brand-magenta/20" },
  { id: "col-13", name: "Classic Pinterest Moodboard", type: "Pinterest Moodboard", aspectRatio: "4:5", frames: 8, previewClass: "grid grid-cols-2 grid-rows-2 gap-2 bg-stone-900/60 p-2" }
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"library" | "creator" | "myspace">("library");
  
  // Theme state
  const [darkTheme, setDarkTheme] = useState(true);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  // Search and Advanced Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [instantIdQuery, setInstantIdQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [filterMood, setFilterMood] = useState("All");
  const [filterColor, setFilterColor] = useState("All");
  const [filterPhotos, setFilterPhotos] = useState("All");
  const [filterVideos, setFilterVideos] = useState("All");

  // Interaction Lists
  const [likedList, setLikedList] = useState<string[]>(["reels-1", "reels-3"]);
  const [savedList, setSavedList] = useState<string[]>(["reels-2", "reels-5"]);
  const [customCollections, setCustomCollections] = useState<Record<string, string[]>>({
    "Wedding": ["reels-2"],
    "Travel": ["reels-5"]
  });
  const [newCollectionName, setNewCollectionName] = useState("");
  const [showAddToCollectionDropdown, setShowAddToCollectionDropdown] = useState<string | null>(null);

  // Share Modal State
  const [sharingTemplate, setSharingTemplate] = useState<any | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  // Referral State
  const [referrals, setReferrals] = useState(REFERRAL_HISTORY);
  const [showInviteCopied, setShowInviteCopied] = useState(false);

  // Creator & Verification State
  const [creatorVerified, setCreatorVerified] = useState(false);
  const [verificationPending, setVerificationPending] = useState(false);
  const [verificationCategory, setVerificationCategory] = useState("Cinematic Travel");
  const [portfolioLink, setPortfolioLink] = useState("");

  // Enterprise Brand Kit State
  const [brandColors, setBrandColors] = useState(["#8a2be2", "#d300c5", "#000000"]);
  const [brandFont, setBrandFont] = useState("Outfit");
  const [teamEmails, setTeamEmails] = useState<string[]>(["colleague@brand.com"]);
  const [newEmail, setNewEmail] = useState("");

  // Admin View State
  const [adminViewEnabled, setAdminViewEnabled] = useState(false);
  const [uploadReviewQueue, setUploadReviewQueue] = useState<any[]>([
    { id: "rev-1", name: "Autumn Cozy Vibes", creator: "@autumn_editor", duration: "14s", media: "5 Photos", category: "Aesthetic" },
    { id: "rev-2", name: "Fast Beat Sync Transitions", creator: "@hype_cuts", duration: "9s", media: "12 Photos", category: "Beat Sync" }
  ]);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState("35");
  const [couponList, setCouponList] = useState<any[]>([{ code: "REEL35", discount: "35%" }]);
  const [announcementText, setAnnouncementText] = useState("");

  // Location recommendation permission
  const [locationAllowed, setLocationAllowed] = useState(false);

  // Sync state with localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const storedLiked = localStorage.getItem("rv_likedList");
        if (storedLiked) setLikedList(JSON.parse(storedLiked));

        const storedSaved = localStorage.getItem("rv_savedList");
        if (storedSaved) setSavedList(JSON.parse(storedSaved));

        const storedCollections = localStorage.getItem("rv_customCollections");
        if (storedCollections) setCustomCollections(JSON.parse(storedCollections));

        const storedBrandColors = localStorage.getItem("rv_brandColors");
        if (storedBrandColors) setBrandColors(JSON.parse(storedBrandColors));

        const storedBrandFont = localStorage.getItem("rv_brandFont");
        if (storedBrandFont) setBrandFont(storedBrandFont);

        const storedTeamEmails = localStorage.getItem("rv_teamEmails");
        if (storedTeamEmails) setTeamEmails(JSON.parse(storedTeamEmails));

        const storedNotifications = localStorage.getItem("rv_notifications");
        if (storedNotifications) setNotifications(JSON.parse(storedNotifications));

        const storedCouponList = localStorage.getItem("rv_couponList");
        if (storedCouponList) setCouponList(JSON.parse(storedCouponList));

        const storedVerified = localStorage.getItem("rv_creatorVerified");
        if (storedVerified) setCreatorVerified(JSON.parse(storedVerified));
      } catch (e) {
        console.error("Failed to load state from localStorage", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("rv_likedList", JSON.stringify(likedList));
  }, [likedList]);

  useEffect(() => {
    localStorage.setItem("rv_savedList", JSON.stringify(savedList));
  }, [savedList]);

  useEffect(() => {
    localStorage.setItem("rv_customCollections", JSON.stringify(customCollections));
  }, [customCollections]);

  useEffect(() => {
    localStorage.setItem("rv_brandColors", JSON.stringify(brandColors));
  }, [brandColors]);

  useEffect(() => {
    localStorage.setItem("rv_brandFont", brandFont);
  }, [brandFont]);

  useEffect(() => {
    localStorage.setItem("rv_teamEmails", JSON.stringify(teamEmails));
  }, [teamEmails]);

  useEffect(() => {
    localStorage.setItem("rv_notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("rv_couponList", JSON.stringify(couponList));
  }, [couponList]);

  useEffect(() => {
    localStorage.setItem("rv_creatorVerified", JSON.stringify(creatorVerified));
  }, [creatorVerified]);

  // Filter templates based on all advanced specifications
  const displayedTemplates = TEMPLATES.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.rvId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.song.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.creator.username.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "All" || t.category === selectedCategory;
    const matchesMood = filterMood === "All" || t.mood === filterMood;
    const matchesColor = filterColor === "All" || t.color === filterColor;
    
    const matchesPhotos = filterPhotos === "All" || 
      (filterPhotos === "0" && t.photos === 0) ||
      (filterPhotos === "1-5" && t.photos >= 1 && t.photos <= 5) ||
      (filterPhotos === "6+" && t.photos >= 6);

    const matchesVideos = filterVideos === "All" ||
      (filterVideos === "0" && t.videos === 0) ||
      (filterVideos === "1-3" && t.videos >= 1 && t.videos <= 3) ||
      (filterVideos === "4+" && t.videos >= 4);

    return matchesSearch && matchesCategory && matchesMood && matchesColor && matchesPhotos && matchesVideos;
  });

  // AI location based recommendation simulation
  const locationTemplates = TEMPLATES.filter(t => t.mood === "Calm" || t.category === "Travel");

  // Handler helpers
  const handleLike = (id: string) => {
    setLikedList(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleSave = (id: string) => {
    setSavedList(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleInstantOpen = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = TEMPLATES.find(t => t.rvId.toUpperCase() === instantIdQuery.toUpperCase());
    if (matched) {
      window.location.href = `/editor?templateId=${matched.id}`;
    } else {
      alert(`Template with ID "${instantIdQuery}" not found. Try searching for RV-000001.`);
    }
  };

  const handleAddToCollection = (templateId: string, colName: string) => {
    setCustomCollections(prev => {
      const items = prev[colName] || [];
      if (items.includes(templateId)) {
        return { ...prev, [colName]: items.filter(x => x !== templateId) };
      }
      return { ...prev, [colName]: [...items, templateId] };
    });
    setShowAddToCollectionDropdown(null);
  };

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCollectionName.trim()) return;
    setCustomCollections(prev => ({
      ...prev,
      [newCollectionName.trim()]: []
    }));
    setNewCollectionName("");
  };

  const handleVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVerificationPending(true);
    alert("Verification application submitted! Admin queue review is pending.");
  };

  const handleAddTeamMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim()) return;
    setTeamEmails([...teamEmails, newEmail]);
    setNewEmail("");
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    setCouponList([...couponList, { code: couponCode.toUpperCase(), discount: `${couponDiscount}%` }]);
    setCouponCode("");
  };

  const handleBroadcastAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementText.trim()) return;
    const newNot = {
      id: `not-${Date.now()}`,
      title: "Broadcast Announcement 📢",
      body: announcementText,
      timestamp: "Just now",
      unread: true,
      type: "system" as const
    };
    setNotifications([newNot, ...notifications]);
    setAnnouncementText("");
    alert("Announcement broadcasted successfully to all notification folders!");
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  return (
    <div className={`min-h-screen ${darkTheme ? "bg-brand-bg text-gray-100" : "light-theme bg-gray-50 text-gray-900"} flex flex-col font-sans transition-colors duration-300`}>
      
      {/* HEADER BAR */}
      <header className="sticky top-0 z-30 glass-panel border-b border-white/5 px-4 md:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer">
              <ArrowLeft className="h-4.5 w-4.5" />
            </button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-magenta flex items-center justify-center text-white">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <span className="text-base font-extrabold tracking-wider font-outfit">ReelVerse Studio</span>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 bg-black/35 rounded-2xl p-1 border border-white/5">
          <button 
            onClick={() => setActiveTab("library")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "library" ? "bg-brand-purple text-white shadow-lg" : "text-gray-400 hover:text-white"
            }`}
          >
            <Compass className="h-4 w-4" /> Explore Library
          </button>
          <button 
            onClick={() => setActiveTab("creator")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "creator" ? "bg-brand-purple text-white shadow-lg" : "text-gray-400 hover:text-white"
            }`}
          >
            <BarChart2 className="h-4 w-4" /> Creator Hub
          </button>
          <button 
            onClick={() => setActiveTab("myspace")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "myspace" ? "bg-brand-purple text-white shadow-lg" : "text-gray-400 hover:text-white"
            }`}
          >
            <User className="h-4 w-4" /> My Space
          </button>
        </div>

        {/* Configurations icons */}
        <div className="flex items-center gap-2">
          {/* Notifications button */}
          <div className="relative group">
            <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all relative cursor-pointer">
              <Bell className="h-4.5 w-4.5" />
              {notifications.some(n => n.unread) && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-neon" />
              )}
            </button>

            {/* Dropdown notifications list */}
            <div className="absolute right-0 mt-2 w-80 rounded-2xl glass-panel border border-white/10 p-4 shadow-2xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all z-40 bg-brand-dark-light">
              <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-2.5">
                <span className="font-bold text-xs">Announcements Inbox</span>
                <button onClick={markAllRead} className="text-[10px] text-brand-purple-light hover:underline cursor-pointer">
                  Mark all read
                </button>
              </div>
              <div className="space-y-3.5 max-h-60 overflow-y-auto">
                {notifications.map(n => (
                  <div key={n.id} className={`p-2.5 rounded-xl border text-xxs ${n.unread ? "bg-brand-purple/10 border-brand-purple/20" : "bg-white/5 border-white/5 text-gray-400"}`}>
                    <div className="flex justify-between font-bold text-gray-200">
                      <span>{n.title}</span>
                      <span className="text-[8px] text-gray-500">{n.timestamp}</span>
                    </div>
                    <p className="mt-1 leading-relaxed">{n.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={() => setDarkTheme(prev => !prev)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
          >
            {darkTheme ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        
        {/* VIEW 1: TEMPLATE CATALOG & FILTERS */}
        {activeTab === "library" && (
          <div className="space-y-10">
            
            {/* Instant Launcher & Search Panel */}
            <div className="glass-panel border border-white/5 rounded-3xl p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
              
              {/* Launcher input */}
              <div className="lg:col-span-1 border-r border-white/5 pr-0 lg:pr-6">
                <h3 className="font-bold text-sm text-gray-200 flex items-center gap-1.5">
                  <Play className="h-4.5 w-4.5 text-brand-purple-light" /> Instant Launch Studio
                </h3>
                <form onSubmit={handleInstantOpen} className="mt-3 flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter ID: e.g. RV-000001"
                    value={instantIdQuery}
                    onChange={(e) => setInstantIdQuery(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl glass-input text-xs uppercase"
                  />
                  <button type="submit" className="px-4 py-2.5 rounded-xl bg-brand-purple hover:bg-brand-purple-light text-white text-xs font-bold transition-all cursor-pointer">
                    Launch
                  </button>
                </form>
              </div>

              {/* Main Search Panel & Filter toggle */}
              <div className="lg:col-span-2 flex flex-col md:flex-row gap-4 items-center w-full">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search by ID, song track, mood (e.g. Calm, Energetic), creator..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl glass-input text-xs"
                  />
                </div>

                <button 
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  className={`px-4.5 py-3 rounded-2xl border text-xs font-bold flex items-center gap-1.5 transition-all w-full md:w-auto cursor-pointer ${
                    showAdvancedFilters ? "bg-brand-purple text-white border-brand-purple" : "bg-white/5 border-white/5 text-gray-400 hover:text-white"
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4" /> Filter parameters
                </button>
              </div>
            </div>

            {/* Advanced Filters Panel */}
            <AnimatePresence>
              {showAdvancedFilters && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="glass-panel border border-white/5 rounded-3xl p-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-xxs text-gray-400">
                    <div>
                      <span className="font-bold uppercase mb-1 block">Mood Vibe</span>
                      <select value={filterMood} onChange={(e) => setFilterMood(e.target.value)} className="w-full px-2 py-2 rounded-lg bg-brand-dark text-xs border border-white/5">
                        <option value="All">All Moods</option>
                        <option value="Energetic">Energetic</option>
                        <option value="Cinematic">Cinematic</option>
                        <option value="Nostalgic">Nostalgic</option>
                        <option value="Luxury">Luxury</option>
                        <option value="Calm">Calm</option>
                      </select>
                    </div>

                    <div>
                      <span className="font-bold uppercase mb-1 block">Color Palette</span>
                      <select value={filterColor} onChange={(e) => setFilterColor(e.target.value)} className="w-full px-2 py-2 rounded-lg bg-brand-dark text-xs border border-white/5">
                        <option value="All">All Colors</option>
                        <option value="Purple">Purple</option>
                        <option value="Orange">Orange</option>
                        <option value="Blue">Blue</option>
                        <option value="Black">Black</option>
                        <option value="Green">Green</option>
                        <option value="Red">Red</option>
                        <option value="Brown">Brown</option>
                        <option value="Magenta">Magenta</option>
                      </select>
                    </div>

                    <div>
                      <span className="font-bold uppercase mb-1 block">Photos Count</span>
                      <select value={filterPhotos} onChange={(e) => setFilterPhotos(e.target.value)} className="w-full px-2 py-2 rounded-lg bg-brand-dark text-xs border border-white/5">
                        <option value="All">Any Count</option>
                        <option value="0">0 Photos (Video only)</option>
                        <option value="1-5">1 - 5 Photos</option>
                        <option value="6+">6+ Photos</option>
                      </select>
                    </div>

                    <div>
                      <span className="font-bold uppercase mb-1 block">Videos Count</span>
                      <select value={filterVideos} onChange={(e) => setFilterVideos(e.target.value)} className="w-full px-2 py-2 rounded-lg bg-brand-dark text-xs border border-white/5">
                        <option value="All">Any Count</option>
                        <option value="0">0 Videos (Photo only)</option>
                        <option value="1-3">1 - 3 Videos</option>
                        <option value="4+">4+ Videos</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* AI Location Recommendation Banner */}
            <div className="glass-panel border border-brand-purple/20 bg-brand-purple/5 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-left">
                <div className="h-11 w-11 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple-light">
                  <MapPin className="h-5.5 w-5.5 animate-bounce" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-200">Enable AI Location Vibe Recommendations</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5">Let AI recommend local seasonal styles, festival templates, and local trending audio tracks.</p>
                </div>
              </div>
              <button
                onClick={() => setLocationAllowed(!locationAllowed)}
                className={`px-4.5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                  locationAllowed ? "bg-emerald-500 text-white" : "bg-white/5 hover:bg-white/10 text-gray-300"
                }`}
              >
                {locationAllowed ? "Location Allowed ✓" : "Grant AI Permission"}
              </button>
            </div>

            {/* Location recommendation templates display */}
            {locationAllowed && (
              <div className="space-y-4">
                <h3 className="font-bold text-xs text-brand-purple-light tracking-wide">📍 Recommended for your location & season</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {locationTemplates.slice(0, 4).map(t => (
                    <Link key={t.id} href={`/editor?templateId=${t.id}`} className="p-3 bg-brand-dark-light/50 border border-white/5 rounded-2xl flex items-center justify-between text-[11px] hover:border-brand-purple/30 transition-all">
                      <div>
                        <p className="font-bold text-gray-200">{t.name}</p>
                        <p className="text-[9px] text-gray-500">{t.category} • {t.duration}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-500" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Template lists */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-extrabold font-outfit text-base text-gray-300">Templates catalog ({displayedTemplates.length})</h2>
                <div className="flex gap-2 overflow-x-auto pb-1 max-w-[200px] sm:max-w-md scrollbar-none">
                  {["All", "Beat Sync", "Cinematic", "Aesthetic", "Photo Dump"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1 rounded-xl text-xxs font-bold whitespace-nowrap cursor-pointer transition-all ${
                        selectedCategory === cat ? "bg-brand-purple text-white" : "bg-white/5 text-gray-400"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {displayedTemplates.map((template) => (
                  <div 
                    key={template.id}
                    className="group rounded-2xl glass-panel border border-white/5 overflow-hidden flex flex-col justify-between"
                  >
                    {/* Animated gradient preview frame */}
                    <div 
                      className="h-56 relative flex flex-col justify-between p-4"
                      style={{ background: template.previewUrl }}
                    >
                      <div className="flex justify-between items-center z-10">
                        <span className="px-2 py-0.5 rounded bg-black/60 text-[9px] font-bold text-gray-300">
                          {template.duration} • {template.mediaRequired}
                        </span>
                        {template.trending && (
                          <span className="px-2 py-0.5 rounded bg-brand-neon text-white text-[9px] font-bold flex items-center gap-0.5 shadow-md">
                            <Flame className="h-3 w-3 fill-white" /> Trending
                          </span>
                        )}
                      </div>

                      {/* Play overlay button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/35 backdrop-blur-xs">
                        <Link href={`/editor?templateId=${template.id}`}>
                          <button className="h-10 w-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer">
                            <Play className="h-4.5 w-4.5 fill-black ml-0.5" />
                          </button>
                        </Link>
                      </div>

                      <div className="z-10 mt-auto flex items-center justify-between">
                        <span className="text-[9px] font-bold text-white/80 bg-black/40 px-1.5 py-0.5 rounded">
                          {template.rvId}
                        </span>
                        {template.creator.verified && (
                          <span className="px-1.5 py-0.5 rounded bg-brand-purple/60 text-white text-[8px] font-semibold flex items-center gap-0.5">
                            <CheckCircle2 className="h-2.5 w-2.5" /> Verified
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Footer contents */}
                    <div className="p-4 bg-black/20 flex flex-col gap-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-xs text-gray-200 line-clamp-1">{template.name}</h3>
                          <p className="text-[10px] text-gray-500 mt-0.5">
                            Song: {template.song} • Mood: {template.mood}
                          </p>
                          <p className="text-[9px] text-gray-600 font-bold mt-1">
                            Uses: {(template.creator.uses / 1000).toFixed(0)}K • Rating: ⭐ {template.creator.rating}
                          </p>
                        </div>

                        <div className="flex items-center gap-0.5">
                          <button 
                            onClick={() => handleLike(template.id)}
                            className="p-1 rounded hover:bg-white/5"
                          >
                            <Heart className={`h-4 w-4 ${likedList.includes(template.id) ? "text-red-500 fill-red-500" : "text-gray-500"}`} />
                          </button>
                          <button 
                            onClick={() => handleSave(template.id)}
                            className="p-1 rounded hover:bg-white/5"
                          >
                            <Bookmark className={`h-4 w-4 ${savedList.includes(template.id) ? "text-brand-neon fill-brand-neon" : "text-gray-500"}`} />
                          </button>
                        </div>
                      </div>

                      {/* Collections & Share button controls */}
                      <div className="grid grid-cols-3 gap-2">
                        <Link href={`/editor?templateId=${template.id}`} className="col-span-2">
                          <button className="w-full py-2 rounded-lg bg-brand-purple hover:bg-brand-purple-light text-white font-semibold text-xs transition-all flex items-center justify-center gap-1 cursor-pointer">
                            Use Template
                          </button>
                        </Link>
                        
                        <div className="relative">
                          <button
                            onClick={() => setShowAddToCollectionDropdown(showAddToCollectionDropdown === template.id ? null : template.id)}
                            className="w-full py-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="h-4 w-4" />
                          </button>

                          {/* Collection Dropdown list */}
                          {showAddToCollectionDropdown === template.id && (
                            <div className="absolute right-0 bottom-full mb-2 w-40 rounded-xl glass-panel border border-white/10 p-2 shadow-xl z-20 text-[10px] bg-brand-dark-light">
                              <span className="font-bold text-gray-500 px-2 py-1 block uppercase text-[8px]">Add to folder</span>
                              {Object.keys(customCollections).map((colName) => (
                                <button
                                  key={colName}
                                  onClick={() => handleAddToCollection(template.id, colName)}
                                  className="w-full text-left px-2 py-1.5 hover:bg-white/5 rounded flex justify-between items-center text-gray-300"
                                >
                                  <span>{colName}</span>
                                  {customCollections[colName].includes(template.id) && <Check className="h-3 w-3 text-emerald-500" />}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Ecosystem share trigger */}
                      <button 
                        onClick={() => setSharingTemplate(template)}
                        className="w-full py-1.5 rounded-lg border border-dashed border-white/5 hover:border-brand-purple/40 text-gray-500 hover:text-brand-purple-light font-bold text-[10px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      >
                        <Share2 className="h-3.5 w-3.5" /> Share & Invite Ecosystem
                      </button>

                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SCRL COLLAGE TEMPLATES (13 STYLES) */}
            <div className="space-y-6 pt-6 border-t border-white/5">
              <div>
                <h2 className="font-extrabold font-outfit text-base text-gray-300">SCRL Collage Templates (13 styles)</h2>
                <p className="text-gray-500 text-xs mt-0.5">Continuous layouts with polaroids, moodboards, film strips and classic magazine spreads.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {ALL_13_COLLAGES.slice(0, 6).map((col) => (
                  <div 
                    key={col.id}
                    className="group rounded-2xl glass-panel border border-white/5 overflow-hidden flex flex-col justify-between"
                  >
                    <div className="h-44 p-4 bg-brand-dark/80 relative flex items-center justify-center overflow-hidden">
                      <div className={`w-36 h-28 rounded-lg relative overflow-hidden flex flex-col justify-center items-center shadow-lg transition-transform group-hover:scale-102 duration-300 ${col.previewClass}`}>
                        <div className="flex flex-col items-center gap-1">
                          <Layers className="h-5 w-5 text-brand-purple" />
                          <span className="text-[9px] text-gray-500 font-bold uppercase">{col.type}</span>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Link href={`/editor?collageType=${col.type}`}>
                          <button className="px-4 py-2 rounded-xl bg-white text-black font-bold text-xs shadow-md cursor-pointer">
                            Customize Layout
                          </button>
                        </Link>
                      </div>
                    </div>
                    <div className="p-4 bg-black/25 flex items-center justify-between border-t border-white/5">
                      <div>
                        <h4 className="font-bold text-xs text-gray-200">{col.name}</h4>
                        <p className="text-[10px] text-gray-500 mt-0.5">{col.frames} Collage Frames • Aspect Ratio {col.aspectRatio}</p>
                      </div>
                      <Link href={`/editor?collageType=${col.type}`}>
                        <button className="p-2 rounded-lg bg-brand-purple/10 hover:bg-brand-purple text-brand-purple-light hover:text-white transition-colors cursor-pointer">
                          <Plus className="h-4.5 w-4.5" />
                        </button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* VIEW 2: CREATOR WORKSPACE (PAYOUTS, ANNOUNCEMENTS, ADMIN QUEUE) */}
        {activeTab === "creator" && (
          <div className="space-y-8">
            
            {/* Tab view sub-header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div>
                <h1 className="text-2xl font-black font-outfit">Creator Workspace</h1>
                <p className="text-gray-500 text-xs">Verify your profile, review payouts logs, sell premium presets, or access admin control queues.</p>
              </div>

              {/* Admin Mode Toggle */}
              <button 
                onClick={() => setAdminViewEnabled(!adminViewEnabled)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  adminViewEnabled ? "bg-amber-500 text-black shadow-lg" : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {adminViewEnabled ? "Disable Admin Panel" : "Switch to Admin Control Panel"}
              </button>
            </div>

            {/* NORMAL CREATOR HUB VIEW */}
            {!adminViewEnabled ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Creator stats Verification panel */}
                <div className="space-y-6 lg:col-span-1">
                  <div className="glass-panel border border-white/5 rounded-3xl p-6 space-y-4">
                    <h3 className="font-bold text-sm text-gray-200">Profile Analytics</h3>
                    
                    <div className="space-y-3.5 text-xs text-gray-400">
                      <div className="flex justify-between">
                        <span>Verified Badge Status</span>
                        {creatorVerified ? (
                          <span className="px-2 py-0.5 rounded bg-brand-purple/20 text-brand-purple-light font-bold text-xxs flex items-center gap-0.5">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                          </span>
                        ) : (
                          <span className="text-gray-500 font-bold">Unverified</span>
                        )}
                      </div>
                      
                      <div className="flex justify-between">
                        <span>Followers Count</span>
                        <span className="text-gray-200 font-bold">14.2K</span>
                      </div>

                      <div className="flex justify-between">
                        <span>Total Downloads</span>
                        <span className="text-gray-200 font-bold">198.8K</span>
                      </div>

                      <div className="flex justify-between">
                        <span>Template Uses</span>
                        <span className="text-gray-200 font-bold">425K</span>
                      </div>

                      <div className="flex justify-between">
                        <span>Creator Rank</span>
                        <span className="px-2 py-0.5 rounded bg-brand-neon/15 text-brand-neon font-bold text-xxs flex items-center gap-0.5">
                          <Award className="h-3 w-3" /> Top Creator
                        </span>
                      </div>
                    </div>

                    {/* Apply for verification */}
                    {!creatorVerified && (
                      <div className="border-t border-white/5 pt-4 space-y-3">
                        <h4 className="font-bold text-[10px] text-gray-400 uppercase">Apply for Verification badge</h4>
                        
                        {verificationPending ? (
                          <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl text-xxs text-center font-bold">
                            Application pending admin review
                          </div>
                        ) : (
                          <form onSubmit={handleVerificationSubmit} className="space-y-3 text-xxs">
                            <div>
                              <label className="text-[9px] text-gray-500 block mb-1">Portfolio Link (Instagram/Dribbble)</label>
                              <input 
                                type="url" required placeholder="https://instagram.com/myprofile"
                                value={portfolioLink} onChange={(e) => setPortfolioLink(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg bg-black border border-white/5 text-[10px]"
                              />
                            </div>
                            <div>
                              <label className="text-[9px] text-gray-500 block mb-1">Creative Specialty</label>
                              <select 
                                value={verificationCategory} onChange={(e) => setVerificationCategory(e.target.value)}
                                className="w-full px-2 py-2 rounded-lg bg-black border border-white/5 text-[10px]"
                              >
                                <option value="Cinematic Travel">Cinematic Travel</option>
                                <option value="Beat Sync Music">Beat Sync Music</option>
                                <option value="Aesthetic Fashion">Aesthetic Fashion</option>
                              </select>
                            </div>
                            <button type="submit" className="w-full py-2 rounded-xl bg-brand-purple hover:bg-brand-purple-light text-white font-bold transition-all cursor-pointer">
                              Apply for Badges
                            </button>
                          </form>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Creator Revenue logs */}
                <div className="space-y-6 lg:col-span-2">
                  <div className="glass-panel border border-white/5 rounded-3xl p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-sm text-gray-200">Payout Ledger & Commissions</h3>
                        <p className="text-gray-500 text-xxs mt-0.5">Licensing fees earned from Selling Premium Presets to businesses.</p>
                      </div>
                      <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xxs font-bold transition-colors cursor-pointer">
                        Download PDF Report
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="p-3 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between">
                        <div>
                          <p className="font-bold text-gray-200">Cyberpunk Beat Sync - Premium Commission</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">RV-000001 • Licensing Fee (50%) • 2026-07-10</p>
                        </div>
                        <span className="text-emerald-400 font-extrabold">+$124.50</span>
                      </div>

                      <div className="p-3 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between">
                        <div>
                          <p className="font-bold text-gray-200">Golden Hour Cinematic - Premium Commission</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">RV-000002 • Licensing Fee (50%) • 2026-07-08</p>
                        </div>
                        <span className="text-emerald-400 font-extrabold">+$89.00</span>
                      </div>

                      <div className="p-3 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between">
                        <div>
                          <p className="font-bold text-gray-200">Retro VHS Photo Dump - Commissions</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">RV-000003 • Tips/Donation • 2026-07-05</p>
                        </div>
                        <span className="text-emerald-400 font-extrabold">+$24.00</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs">
                      <span className="text-gray-400">Total Unpaid Balance</span>
                      <span className="text-lg font-black text-white">$237.50</span>
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              // ADMIN CONTROL CENTER PANEL
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Admin queue approve uploads */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="glass-panel border border-white/5 rounded-3xl p-6 space-y-4">
                    <h3 className="font-bold text-sm text-amber-500 flex items-center gap-1.5">
                      <PlusCircle className="h-4.5 w-4.5" /> Uploads Review Queue ({uploadReviewQueue.length})
                    </h3>
                    
                    {uploadReviewQueue.length === 0 ? (
                      <div className="py-6 text-center text-xs text-gray-500">
                        No pending uploads to review. All assets approved!
                      </div>
                    ) : (
                      <div className="space-y-3.5">
                        {uploadReviewQueue.map(q => (
                          <div key={q.id} className="p-3.5 bg-white/5 border border-white/5 rounded-xl flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-gray-200">{q.name}</p>
                              <p className="text-[10px] text-gray-500 mt-0.5">Uploaded by {q.creator} • {q.category} • {q.duration} • {q.media}</p>
                            </div>
                            
                            <div className="flex gap-2">
                              <button 
                                onClick={() => {
                                  alert(`Approved "${q.name}"! Added to the templates catalog.`);
                                  setUploadReviewQueue(prev => prev.filter(x => x.id !== q.id));
                                }}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xxs transition-colors cursor-pointer"
                              >
                                Approve
                              </button>
                              <button 
                                onClick={() => {
                                  alert(`Rejected "${q.name}". Creator notified.`);
                                  setUploadReviewQueue(prev => prev.filter(x => x.id !== q.id));
                                }}
                                className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xxs transition-colors cursor-pointer"
                              >
                                Reject
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Broadcast announcement */}
                  <div className="glass-panel border border-white/5 rounded-3xl p-6 space-y-4">
                    <h3 className="font-bold text-sm text-gray-200">System announcements</h3>
                    
                    <form onSubmit={handleBroadcastAnnouncement} className="space-y-3 text-xs">
                      <div>
                        <label className="text-[10px] text-gray-500 block mb-1">Broadcast Message Body</label>
                        <textarea 
                          required rows={3} placeholder="Write announcement text..."
                          value={announcementText} onChange={(e) => setAnnouncementText(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-black border border-white/5 text-xs text-white"
                        />
                      </div>
                      <button type="submit" className="px-4.5 py-2.5 rounded-xl bg-brand-purple hover:bg-brand-purple-light text-white font-bold transition-all cursor-pointer">
                        Broadcast Announcement
                      </button>
                    </form>
                  </div>
                </div>

                {/* Admin Coupon builder & reports */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="glass-panel border border-white/5 rounded-3xl p-6 space-y-4">
                    <h3 className="font-bold text-sm text-gray-200">Coupon Generator</h3>
                    
                    <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
                      <div>
                        <label className="text-[10px] text-gray-400 block mb-1">Coupon Code</label>
                        <input 
                          type="text" required placeholder="SUMMER35"
                          value={couponCode} onChange={(e) => setCouponCode(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-black border border-white/5 text-xs uppercase"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-gray-400 block mb-1">Discount Rate (%)</label>
                        <input 
                          type="number" required min="5" max="95"
                          value={couponDiscount} onChange={(e) => setCouponDiscount(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-black border border-white/5 text-xs"
                        />
                      </div>
                      <button type="submit" className="w-full py-2.5 rounded-xl bg-brand-purple hover:bg-brand-purple-light text-white font-bold transition-all cursor-pointer">
                        Create Code
                      </button>
                    </form>

                    {/* Active Coupon Codes list */}
                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">Active Coupon Codes</span>
                      <div className="space-y-1.5 text-xxs">
                        {couponList.map((c, i) => (
                          <div key={i} className="p-2 bg-white/5 border border-white/5 rounded-lg flex justify-between items-center text-gray-300">
                            <span className="font-mono font-bold text-brand-purple-light">{c.code}</span>
                            <span>{c.discount} Discount</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* VIEW 3: USER MY SPACE (REFERRALS, BRAND KITS, COLLECTIONS) */}
        {activeTab === "myspace" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left side: Profile Summary & Enterprise Brand Kit */}
            <div className="space-y-6 lg:col-span-1">
              <div className="glass-panel border border-white/5 rounded-3xl p-6 flex flex-col items-center text-center gap-4">
                <div className="h-16 w-16 rounded-full bg-brand-purple/20 border-2 border-brand-purple flex items-center justify-center text-3xl">
                  🕶️
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-gray-200">Visual Creator</h3>
                  <p className="text-xs text-brand-purple-light font-semibold">@me_reelverse</p>
                </div>
              </div>

              {/* ENTERPRISE BRAND KIT */}
              <div className="glass-panel border border-white/5 rounded-3xl p-6 space-y-4">
                <div>
                  <h3 className="font-bold text-sm text-gray-200">Enterprise Brand Kit</h3>
                  <p className="text-gray-500 text-xxs mt-0.5">Store logos, colors, and invite team members to edit assets.</p>
                </div>

                <div className="space-y-3.5 text-xxs">
                  {/* Brand Colors */}
                  <div>
                    <span className="font-bold text-gray-400 mb-1.5 block">Brand Colors</span>
                    <div className="flex gap-2">
                      {brandColors.map((color, i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                          <input 
                            type="color" value={color}
                            onChange={(e) => {
                              const updatedColors = [...brandColors];
                              updatedColors[i] = e.target.value;
                              setBrandColors(updatedColors);
                            }}
                            className="h-7 w-7 rounded border border-white/5 cursor-pointer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Brand Font */}
                  <div>
                    <span className="font-bold text-gray-400 mb-1 block">Primary Brand Font</span>
                    <select 
                      value={brandFont} onChange={(e) => setBrandFont(e.target.value)}
                      className="w-full px-2 py-2 rounded-lg bg-black border border-white/5 text-xs text-gray-300"
                    >
                      <option value="Poppins">Poppins</option>
                      <option value="Outfit">Outfit</option>
                      <option value="Inter">Inter</option>
                      <option value="Bebas Neue">Bebas Neue</option>
                    </select>
                  </div>

                  {/* Logo upload slot */}
                  <div>
                    <span className="font-bold text-gray-400 mb-1 block">Brand Logos</span>
                    <div className="p-3 rounded-lg border border-dashed border-white/10 text-center text-gray-500 cursor-pointer hover:border-brand-purple/40">
                      Upload Logo (.png, .svg)
                    </div>
                  </div>

                  {/* Team Members Invite */}
                  <div className="pt-2 border-t border-white/5">
                    <span className="font-bold text-gray-400 mb-1.5 block">Team Members ({teamEmails.length})</span>
                    <form onSubmit={handleAddTeamMember} className="flex gap-1.5">
                      <input 
                        type="email" required placeholder="colleague@studio.com"
                        value={newEmail} onChange={(e) => setNewEmail(e.target.value)}
                        className="flex-1 px-2.5 py-1.5 rounded bg-black border border-white/5 text-[10px]"
                      />
                      <button type="submit" className="px-3 py-1.5 rounded bg-brand-purple hover:bg-brand-purple-light text-white font-bold cursor-pointer text-[10px]">
                        Invite
                      </button>
                    </form>

                    <div className="mt-2 space-y-1 text-gray-500">
                      {teamEmails.map((em, i) => (
                        <div key={i} className="flex justify-between items-center">
                          <span>{em}</span>
                          <span className="text-[8px] bg-white/5 px-1.5 py-0.5 rounded uppercase">Viewer</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Referrals rewards progress & Saved folders (Collections) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* REFERRAL SYSTEM PANEL */}
              <div className="glass-panel border border-white/5 rounded-3xl p-6 space-y-6">
                <div>
                  <h3 className="font-bold text-sm text-gray-200">Referral Program</h3>
                  <p className="text-gray-500 text-xxs mt-0.5">Invite your creator friends and unlock Pro Studio Premium features.</p>
                </div>

                {/* Progress bar info */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xxs text-gray-400">
                    <span>Unlocked: 7 Days Premium (2 Joined)</span>
                    <span>Next milestone: 5 referrals (1 Month)</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-gradient-to-r from-brand-purple to-brand-magenta w-[40%]" />
                  </div>
                  <div className="flex justify-between text-[9px] text-gray-600 font-bold uppercase">
                    <span>1 Ref (7d Premium) ✓</span>
                    <span>5 Refs (30d Premium)</span>
                    <span>20 Refs (365d Premium)</span>
                  </div>
                </div>

                {/* Invite Link copy */}
                <div className="p-3 bg-brand-purple/10 border border-brand-purple/20 rounded-xl flex items-center justify-between">
                  <span className="font-mono text-xxs text-gray-300 truncate">https://reelverse.app/invite?code=RVME420</span>
                  
                  <button 
                    onClick={() => {
                      setLinkCopied(true);
                      setTimeout(() => setLinkCopied(false), 2000);
                      navigator.clipboard.writeText("https://reelverse.app/invite?code=RVME420");
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-brand-purple hover:bg-brand-purple-light text-white text-xxs font-bold transition-all cursor-pointer"
                  >
                    {linkCopied ? "Copied!" : "Copy Link"}
                  </button>
                </div>

                {/* Referral History */}
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Invite History ({referrals.length})</span>
                  <div className="space-y-2 text-xxs">
                    {referrals.map(ref => (
                      <div key={ref.id} className="p-2.5 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between">
                        <span className="font-bold text-gray-300">{ref.username}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-gray-500">{ref.date}</span>
                          <span className={`px-2 py-0.5 rounded font-bold uppercase text-[8px] ${
                            ref.status === "Joined" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                          }`}>
                            {ref.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* FOLDERS AND CUSTOM COLLECTIONS */}
              <div className="glass-panel border border-white/5 rounded-3xl p-6 space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-bold text-sm text-gray-200">Collections (Folders)</h3>
                    <p className="text-gray-500 text-xxs mt-0.5">Organize templates into custom folders for project categories.</p>
                  </div>
                  
                  {/* Create Collection Form */}
                  <form onSubmit={handleCreateCollection} className="flex gap-2 w-full sm:w-auto">
                    <input 
                      type="text" required placeholder="New folder name..."
                      value={newCollectionName} onChange={(e) => setNewCollectionName(e.target.value)}
                      className="px-3 py-1.5 rounded-lg bg-black border border-white/5 text-xxs text-white"
                    />
                    <button type="submit" className="px-3 py-1.5 rounded-lg bg-brand-purple hover:bg-brand-purple-light text-white font-bold text-xxs flex items-center gap-0.5 cursor-pointer">
                      <FolderPlus className="h-3.5 w-3.5" /> Create
                    </button>
                  </form>
                </div>

                {/* List Collections */}
                <div className="space-y-4">
                  {Object.keys(customCollections).map((colName) => (
                    <div key={colName} className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="font-bold text-xs text-gray-200 flex items-center gap-1.5">
                          <Folder className="h-4.5 w-4.5 text-brand-purple-light" /> {colName} ({customCollections[colName].length} items)
                        </span>
                        
                        <button 
                          onClick={() => {
                            setCustomCollections(prev => {
                              const updated = { ...prev };
                              delete updated[colName];
                              return updated;
                            });
                          }}
                          className="text-red-500 hover:bg-red-500/10 p-1 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {customCollections[colName].length === 0 ? (
                        <div className="text-[10px] text-gray-500 italic py-2">
                          Folder is empty. Add templates using the '+' button in catalog cards.
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xxs">
                          {TEMPLATES.filter(t => customCollections[colName].includes(t.id)).map(t => (
                            <div key={t.id} className="p-2 bg-brand-dark rounded-lg flex items-center justify-between">
                              <div>
                                <span className="font-bold text-gray-200">{t.name}</span>
                                <span className="text-[9px] text-gray-500 block mt-0.5">{t.rvId} • {t.duration}</span>
                              </div>
                              <Link href={`/editor?templateId=${t.id}`}>
                                <button className="px-2.5 py-1 rounded bg-brand-purple text-white text-[9px] font-bold cursor-pointer">
                                  Launch
                                </button>
                              </Link>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* SHARE MODAL OVERLAY */}
      <AnimatePresence>
        {sharingTemplate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md glass-panel border border-white/10 rounded-3xl p-8 relative text-center space-y-6 shadow-2xl"
            >
              <button 
                onClick={() => setSharingTemplate(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-1.5">
                <span className="text-brand-purple-light font-bold text-xs uppercase tracking-wider block">Share Template Preset</span>
                <h3 className="font-extrabold text-base text-white font-outfit">{sharingTemplate.name}</h3>
                <p className="text-[10px] text-gray-500">ID: {sharingTemplate.rvId} • Song: {sharingTemplate.song}</p>
              </div>

              {/* QR CODE MOCKUP */}
              <div className="p-4 bg-white rounded-2xl w-32 h-32 mx-auto flex items-center justify-center border-4 border-brand-purple/20 shadow-lg relative">
                <QrCode className="h-24 w-24 text-black" />
                <span className="absolute -bottom-2 bg-brand-purple text-white px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider">
                  Scan to edit
                </span>
              </div>

              {/* Share actions */}
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    onClick={() => alert("Redirecting to WhatsApp share template message...")}
                    className="py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-colors cursor-pointer"
                  >
                    WhatsApp
                  </button>
                  <button 
                    onClick={() => alert("Copying Instagram share tag details...")}
                    className="py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-colors cursor-pointer"
                  >
                    Instagram
                  </button>
                  <button 
                    onClick={() => alert("Redirecting to Telegram share...")}
                    className="py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-colors cursor-pointer"
                  >
                    Telegram
                  </button>
                  <button 
                    onClick={() => alert("Redirecting to X (formerly Twitter) post creator...")}
                    className="py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-colors cursor-pointer"
                  >
                    X / Twitter
                  </button>
                  <button 
                    onClick={() => alert("Redirecting to Facebook feed poster...")}
                    className="py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-colors cursor-pointer"
                  >
                    Facebook
                  </button>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(`<iframe src="https://reelverse.app/embed?id=${sharingTemplate.id}" width="240" height="420" frameborder="0"></iframe>`);
                      alert("Embed iframe code copied to clipboard!");
                    }}
                    className="py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-colors cursor-pointer"
                  >
                    Embed Code
                  </button>
                </div>

                {/* Copiable shared URL */}
                <div className="p-3 bg-black rounded-xl border border-white/5 flex items-center justify-between text-xxs">
                  <span className="font-mono text-gray-400 truncate">https://reelverse.app/shared?id={sharingTemplate.rvId}</span>
                  <button
                    onClick={() => {
                      setLinkCopied(true);
                      setTimeout(() => setLinkCopied(false), 2000);
                      navigator.clipboard.writeText(`https://reelverse.app/shared?id=${sharingTemplate.rvId}`);
                    }}
                    className="text-brand-purple-light font-bold hover:underline cursor-pointer"
                  >
                    {linkCopied ? "Copied!" : "Copy Link"}
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5">
                <Link href={`/editor?templateId=${sharingTemplate.id}`} className="w-full">
                  <button className="w-full py-3 rounded-2xl bg-brand-purple text-white font-bold cursor-pointer">
                    Use Template Now
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
