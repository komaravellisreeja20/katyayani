"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Play, Search, Heart, Bookmark, ArrowRight, Check, 
  ChevronDown, HelpCircle, Star, Music, User, Video, LayoutGrid, 
  Flame, Monitor, Layers, Eye, Smartphone, Zap, Sliders
} from "lucide-react";
import { TEMPLATES, CATEGORIES, FEATURED_CREATORS, TESTIMONIALS, FAQS } from "@/data/mockData";

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Trending Reels");
  const [likedTemplates, setLikedTemplates] = useState<string[]>([]);
  const [savedTemplates, setSavedTemplates] = useState<string[]>([]);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");
  
  // Auth state simulation
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  
  // Carousel template filters
  const filteredTemplates = TEMPLATES.filter(t => 
    (searchQuery === "" || t.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleLike = (id: string) => {
    setLikedTemplates(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleSave = (id: string) => {
    setSavedTemplates(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Mock login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (userEmail.trim()) {
      setIsLoggedIn(true);
      setShowLoginModal(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-brand-bg text-gray-100 font-sans selection:bg-brand-purple/30 selection:text-white">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[800px] right-1/4 w-[600px] h-[600px] bg-brand-magenta/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[400px] left-10 w-[400px] h-[400px] bg-brand-neon/5 rounded-full blur-[100px] pointer-events-none" />

      {/* NAV BAR */}
      <nav className="sticky top-0 z-40 glass-panel border-b border-white/5 px-4 md:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-magenta flex items-center justify-center shadow-lg shadow-brand-purple/20 group-hover:scale-105 transition-transform">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-wider font-outfit bg-gradient-to-r from-white via-gray-200 to-brand-neon bg-clip-text text-transparent">
            Reel<span className="text-brand-neon">Verse</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <Link href="#templates" className="hover:text-brand-purple-light transition-colors">Templates</Link>
          <Link href="#features" className="hover:text-brand-purple-light transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-brand-purple-light transition-colors">Pricing</Link>
          <Link href="#faq" className="hover:text-brand-purple-light transition-colors">FAQ</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <button className="hidden sm:inline-flex px-4 py-2 rounded-xl text-sm font-semibold glass-input hover:bg-white/10 transition-colors">
              Templates Library
            </button>
          </Link>

          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <Link href="/dashboard">
                <button className="px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-brand-purple to-brand-magenta text-white hover:opacity-90 shadow-md shadow-brand-purple/10 transition-opacity">
                  My Studio
                </button>
              </Link>
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="text-xs text-gray-400 hover:text-white underline cursor-pointer"
              >
                Log out
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setShowLoginModal(true)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-brand-purple to-brand-magenta text-white hover:shadow-lg hover:shadow-brand-purple/20 transition-all cursor-pointer"
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-16 px-4 md:px-8 text-center max-w-7xl mx-auto overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-6"
        >
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-brand-purple/30 text-xs font-semibold text-brand-purple-light shadow-sm">
            <Flame className="h-3.5 w-3.5 text-brand-magenta animate-pulse" />
            AI-Powered Content Engine for Instagram Creators
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-outfit max-w-4xl leading-[1.1] bg-gradient-to-b from-white via-white to-gray-400 bg-clip-text text-transparent">
            Where Reels Become <span className="bg-gradient-to-r from-brand-purple via-brand-magenta to-brand-neon bg-clip-text text-transparent">Art</span>
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl font-inter leading-relaxed">
            Unleash professional Instagram Reels, cinematic stories, scroll-stopping collages, and carousels. Powered by beat-sync and AI automation, crafted for small creators to stand out instantly.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
            <Link href="/editor">
              <button className="px-8 py-4 rounded-2xl text-base font-bold bg-gradient-to-r from-brand-purple via-brand-magenta to-brand-neon text-white shadow-xl shadow-brand-purple/30 hover:scale-[1.03] transition-all flex items-center gap-2 group cursor-pointer">
                Launch Creator Studio
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/dashboard">
              <button className="px-8 py-4 rounded-2xl text-base font-bold glass-panel border border-white/10 text-white hover:bg-white/5 hover:border-white/20 transition-all flex items-center gap-2 cursor-pointer">
                Explore Templates
                <LayoutGrid className="h-5 w-5 text-brand-purple-light" />
              </button>
            </Link>
          </div>

          {/* Trust Badge */}
          <div className="flex items-center justify-center gap-2 mt-8 text-xs text-gray-500 font-medium">
            <div className="flex -space-x-2">
              <span className="h-7 w-7 rounded-full bg-indigo-900 border border-brand-bg flex items-center justify-center text-xxs">👩</span>
              <span className="h-7 w-7 rounded-full bg-purple-900 border border-brand-bg flex items-center justify-center text-xxs">👨</span>
              <span className="h-7 w-7 rounded-full bg-pink-900 border border-brand-bg flex items-center justify-center text-xxs">🧑</span>
            </div>
            <span>Trusted by over <strong className="text-gray-300">45,000+ creators</strong> worldwide</span>
          </div>
        </motion.div>

        {/* Dynamic Mobile/Desktop Device Preview Graphic */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2 }}
          className="mt-16 relative mx-auto max-w-4xl"
        >
          {/* Glass Card Mockup */}
          <div className="relative mx-auto rounded-3xl glass-panel border border-white/10 p-4 shadow-2xl shadow-purple-900/10 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4 text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="bg-white/5 px-4 py-1 rounded-full text-gray-400 font-mono tracking-wide text-xxs">
                editor.reelverse.app/canvas
              </div>
              <div className="flex items-center gap-1.5 text-brand-purple-light font-semibold">
                <Zap className="h-3.5 w-3.5" /> AI Ready
              </div>
            </div>

            {/* Screen layout mockup */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[350px] sm:h-[480px]">
              {/* Sidebar */}
              <div className="hidden md:flex flex-col gap-2.5 text-left border-r border-white/5 pr-4 h-full text-xs">
                <span className="text-gray-500 font-bold tracking-wider uppercase mb-1">STYLING TOOLKIT</span>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex items-center gap-2">
                  <Music className="h-4 w-4 text-brand-purple" />
                  <div>
                    <p className="font-semibold text-gray-200">Audio Sync</p>
                    <p className="text-[10px] text-gray-500">Lofi Vibes • Beat matched</p>
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-brand-magenta" />
                  <div>
                    <p className="font-semibold text-gray-200">VHS Glow Effect</p>
                    <p className="text-[10px] text-gray-500">Opacity: 85% • Speed: Normal</p>
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-brand-purple/20 border border-brand-purple/30 flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-brand-neon" />
                  <div>
                    <p className="font-semibold text-gray-200">CapCut-style Editor</p>
                    <p className="text-[10px] text-brand-purple-light">Drag, Crop & Scale</p>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-white/5">
                  <span className="text-gray-500 font-semibold mb-1 block">FONTS LIBRARY</span>
                  <div className="flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-poppins">Poppins</span>
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-playfair text-brand-purple-light">Playfair</span>
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-bebas">Bebas</span>
                  </div>
                </div>
              </div>

              {/* Main Canvas Editor Mockup */}
              <div className="md:col-span-2 relative bg-brand-dark rounded-2xl border border-white/5 overflow-hidden flex flex-col justify-between p-4">
                {/* Canvas ruler & helper */}
                <div className="flex justify-between items-center text-xs text-gray-500 border-b border-white/5 pb-2">
                  <span>Instagram Reel (9:16)</span>
                  <span>1080 x 1920 px</span>
                </div>

                {/* Simulated Video Canvas */}
                <div className="flex-1 my-3 rounded-xl bg-gradient-to-tr from-brand-purple/20 via-brand-magenta/10 to-indigo-900/20 relative overflow-hidden flex items-center justify-center group">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-purple/30 via-transparent to-transparent animate-pulse-slow" />
                  <div className="absolute inset-0 border border-dashed border-white/10 m-3 rounded-lg flex flex-col items-center justify-center p-4">
                    
                    {/* Media frame */}
                    <div className="w-[110px] h-[190px] rounded-lg border-2 border-white/20 shadow-2xl relative overflow-hidden bg-black/40 flex flex-col justify-end p-2.5">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                      <div className="absolute top-2 right-2 z-20 bg-brand-purple px-1.5 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider text-white">
                        Beat Sync
                      </div>
                      
                      <div className="relative z-20 text-[9px] text-left">
                        <p className="font-bold font-poppins text-white">Aesthetic Escape</p>
                        <p className="text-[7px] text-gray-300">0.05s beat drop</p>
                      </div>
                      
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="h-3 w-3 text-white fill-white ml-0.5" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-neon animate-ping" />
                      <span className="text-[10px] text-gray-400 font-medium">Real-time preview rendering</span>
                    </div>

                  </div>
                </div>

                {/* Timeline tracks mockup */}
                <div className="space-y-1.5">
                  <div className="h-6 rounded bg-white/5 border border-white/5 flex items-center px-2 justify-between text-[10px] text-gray-400">
                    <span className="flex items-center gap-1"><Video className="h-3 w-3 text-brand-magenta" /> Media Track</span>
                    <span className="font-mono text-xxs">0:00 / 0:11</span>
                  </div>
                  <div className="h-6 rounded bg-brand-purple/20 border border-brand-purple/30 flex items-center px-2 justify-between text-[10px] text-brand-purple-light">
                    <span className="flex items-center gap-1"><Music className="h-3 w-3" /> Audio Beat Drop</span>
                    <span className="font-mono text-xxs">Synced</span>
                  </div>
                </div>
              </div>

              {/* Right Panel / AI Tools */}
              <div className="hidden md:flex flex-col gap-3 text-left border-l border-white/5 pl-4 h-full text-xs">
                <span className="text-gray-500 font-bold tracking-wider uppercase mb-1">AI CREATIVE TOOLS</span>
                
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">AI Caption Generator</label>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-[11px] leading-relaxed text-gray-300">
                    &ldquo;Golden hour coffee aesthetic. Finding magic in the quiet mornings... ✨☕ #Aesthetic #Trending #Reels&rdquo;
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">AI Beat Sync Settings</label>
                  <div className="flex gap-2">
                    <button className="flex-1 py-1.5 rounded-lg bg-brand-purple text-center font-bold text-[10px]">Snappy</button>
                    <button className="flex-1 py-1.5 rounded-lg bg-white/5 text-center text-gray-400 text-[10px]">Cinematic</button>
                  </div>
                </div>

                <div className="mt-auto">
                  <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold flex items-center justify-center gap-1 shadow-lg shadow-emerald-500/10 text-xs">
                    Export Watermark-Free
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* TRENDING TEMPLATES SHOWCASE */}
      <section id="templates" className="py-20 bg-brand-dark/50 border-y border-white/5 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-outfit text-white">
                Trending Templates
              </h2>
              <p className="text-gray-400 mt-2 font-inter max-w-lg">
                Fresh, viral templates updated daily. Built with beat-sync and modern SCRL-collage ratios to skyrocket your Instagram views.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-3.5 h-4.5 w-4.5 text-gray-500" />
              <input
                type="text"
                placeholder="Search viral templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl glass-input text-sm placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTemplates.map((template) => (
              <div 
                key={template.id}
                className="group rounded-2xl glass-panel border border-white/5 overflow-hidden flex flex-col justify-between shadow-xl"
              >
                {/* Preview Thumbnail */}
                <div 
                  className="h-64 relative flex flex-col justify-between p-4 group-hover:opacity-90 transition-opacity"
                  style={{ background: template.previewUrl }}
                >
                  <div className="flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold text-gray-300">
                      {template.duration} • {template.mediaRequired}
                    </span>
                    {template.trending && (
                      <span className="px-2.5 py-1 rounded-full bg-brand-neon text-white text-[10px] font-bold flex items-center gap-1 shadow-lg shadow-brand-neon/20">
                        <Flame className="h-3 w-3 fill-white" /> Trending
                      </span>
                    )}
                  </div>

                  {/* Play Trigger overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-xs">
                    <Link href={`/editor?templateId=${template.id}`}>
                      <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl hover:scale-110 transition-transform cursor-pointer">
                        <Play className="h-5 w-5 fill-black ml-0.5" />
                      </button>
                    </Link>
                  </div>

                  <div className="flex items-center justify-between z-10 mt-auto">
                    <span className="text-[10px] text-gray-300 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded">
                      {template.creator.username}
                    </span>
                  </div>
                </div>

                {/* Footer Details */}
                <div className="p-4 bg-brand-dark/90 flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-gray-200 group-hover:text-brand-purple-light transition-colors line-clamp-1">
                        {template.name}
                      </h3>
                      <p className="text-xxs text-gray-500 font-medium tracking-wide mt-0.5">
                        {template.category} • {(template.popularity).toFixed(0)}K Uses
                      </p>
                    </div>
                    
                    {/* Buttons: Like, Save */}
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => toggleLike(template.id)}
                        className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                      >
                        <Heart className={`h-4.5 w-4.5 ${likedTemplates.includes(template.id) ? "text-red-500 fill-red-500" : "text-gray-500"}`} />
                      </button>
                      <button 
                        onClick={() => toggleSave(template.id)}
                        className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                      >
                        <Bookmark className={`h-4.5 w-4.5 ${savedTemplates.includes(template.id) ? "text-brand-neon fill-brand-neon" : "text-gray-500"}`} />
                      </button>
                    </div>
                  </div>

                  <Link href={`/editor?templateId=${template.id}`} className="w-full">
                    <button className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-brand-purple hover:text-white border border-white/5 hover:border-brand-purple text-gray-300 font-semibold text-xs transition-all flex items-center justify-center gap-1 cursor-pointer">
                      Use Template
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-outfit text-white">
            Explore Categories
          </h2>
          <p className="text-gray-400 mt-2 font-inter max-w-md mx-auto">
            Quick filtering for whatever style you need to produce. Optimized layout presets for every social application.
          </p>
        </div>

        {/* Category bubbles grid */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-5xl mx-auto">
          {CATEGORIES.slice(0, 15).map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4.5 py-2 rounded-2xl text-xs font-semibold tracking-wide border transition-all cursor-pointer ${
                selectedCategory === category 
                  ? "bg-gradient-to-r from-brand-purple to-brand-magenta text-white border-brand-purple shadow-lg shadow-brand-purple/25"
                  : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
          <Link href="/dashboard" className="px-4.5 py-2 rounded-2xl text-xs font-semibold tracking-wide border bg-brand-neon/10 text-brand-neon border-brand-neon/20 hover:bg-brand-neon/20 transition-all flex items-center gap-1">
            See all 24+ Categories <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* FEATURED CREATORS */}
      <section className="py-20 bg-brand-dark/30 border-t border-white/5 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-outfit text-white">
              Featured Template Creators
            </h2>
            <p className="text-gray-400 mt-2 font-inter max-w-md mx-auto">
              Follow expert designers and video editors who create viral presets specifically for ReelVerse creators.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_CREATORS.map((creator, i) => (
              <div 
                key={i}
                className="glass-card rounded-2xl p-6 flex flex-col items-center text-center gap-4 group"
              >
                <div className="h-16 w-16 rounded-2xl bg-brand-dark-light border border-white/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  {creator.avatar}
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-gray-200">{creator.name}</h3>
                  <p className="text-xs text-brand-purple-light font-semibold">{creator.username}</p>
                  <p className="text-[11px] text-gray-500 mt-1">{creator.category}</p>
                </div>
                <div className="mt-2 w-full pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-bold">{creator.followers} Followers</span>
                  <button className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 text-white font-semibold transition-colors cursor-pointer text-xxs">
                    Follow
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-outfit text-white">
            Created with ReelVerse
          </h2>
          <p className="text-gray-400 mt-2 font-inter max-w-md mx-auto">
            Hear from small business owners and creators who scaled their social reach without complex video editing skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div 
              key={i}
              className="glass-panel border border-white/5 rounded-2xl p-7 flex flex-col justify-between relative"
            >
              <span className="text-5xl text-brand-purple-light/20 font-serif absolute top-3 left-4 pointer-events-none">&ldquo;</span>
              <p className="text-sm text-gray-300 leading-relaxed font-inter italic relative z-10 mb-6">
                {t.quote}
              </p>
              
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="h-9 w-9 rounded-full bg-brand-purple/20 flex items-center justify-center text-sm">
                  👤
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-200">{t.author}</h4>
                  <p className="text-xxs text-gray-500">{t.handle} • {t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 bg-brand-dark/50 border-t border-white/5 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-outfit text-white">
              Simple, Transparent Pricing
            </h2>
            <p className="text-gray-400 mt-2 font-inter max-w-md mx-auto">
              Upgrade to unleash high-definition rendering, AI automation, and unlimited assets.
            </p>

            {/* Toggle Switch */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <span className={`text-xs font-semibold ${billingCycle === "monthly" ? "text-white" : "text-gray-500"}`}>Monthly</span>
              <button 
                onClick={() => setBillingCycle(prev => prev === "monthly" ? "yearly" : "monthly")}
                className="w-12 h-6.5 rounded-full bg-white/5 p-1 flex items-center relative border border-white/10"
              >
                <div className={`h-4.5 w-4.5 rounded-full bg-brand-purple transition-transform ${billingCycle === "yearly" ? "translate-x-5.5" : "translate-x-0"}`} />
              </button>
              <span className={`text-xs font-semibold flex items-center gap-1.5 ${billingCycle === "yearly" ? "text-white" : "text-gray-500"}`}>
                Yearly
                <span className="px-2 py-0.5 rounded-md bg-brand-neon/15 text-brand-neon text-[9px] font-bold uppercase">Save 35%</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Free Tier */}
            <div className="glass-panel border border-white/5 rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white font-outfit">Creator Lite</h3>
                <p className="text-xs text-gray-500 mt-1">Perfect for getting started</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white font-outfit">$0</span>
                  <span className="text-xs text-gray-500 font-medium">/ month</span>
                </div>
                
                <ul className="mt-8 space-y-4 text-xs text-gray-300">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Standard resolution download (720p)</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> ReelVerse watermark included</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Access to 50+ free templates</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Basic photo overlays</li>
                  <li className="flex items-center gap-2 text-gray-500"><XIcon /> AI Beat Sync (3 generations/day)</li>
                </ul>
              </div>
              <button 
                onClick={() => setIsLoggedIn(true)}
                className="mt-8 w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                {isLoggedIn ? "Current Plan" : "Get Started Free"}
              </button>
            </div>

            {/* Premium Tier */}
            <div className="glass-panel border-2 border-brand-purple rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden">
              {/* Popular Badge */}
              <div className="absolute top-0 right-0 bg-brand-purple text-white px-4 py-1.5 rounded-bl-2xl text-[9px] font-bold uppercase tracking-wider">
                Most Popular
              </div>

              <div>
                <h3 className="text-xl font-bold text-white font-outfit">Pro Studio</h3>
                <p className="text-xs text-brand-purple-light mt-1">Unlimited editing & AI power</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white font-outfit">
                    {billingCycle === "yearly" ? "$12" : "$19"}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">/ month</span>
                </div>
                
                <ul className="mt-8 space-y-4 text-xs text-gray-300">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-purple-light" /> 4K Ultra-HD Exports (MP4, PNG, PDF)</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-purple-light" /> No watermark, full brand control</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-purple-light" /> Unlimited downloads of 500+ templates</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-purple-light" /> Full AI Suite (Hashtags, Caption, Enhancements)</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-purple-light" /> AI Background Removal & Beat Sync</li>
                </ul>
              </div>
              
              <button className="mt-8 w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-purple via-brand-magenta to-brand-neon text-white font-bold text-sm shadow-xl shadow-brand-purple/20 hover:scale-[1.01] transition-all cursor-pointer">
                Upgrade to Pro Studio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 px-4 md:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-outfit text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 mt-2 font-inter max-w-sm mx-auto">
            Got questions? We have answers to help you start creating instantly.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div 
              key={i}
              className="glass-panel border border-white/5 rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-sm sm:text-base text-gray-200 hover:text-white cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform ${faqOpen === i ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {faqOpen === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    className="overflow-hidden bg-brand-dark/40"
                  >
                    <p className="px-6 pb-6 text-xs sm:text-sm text-gray-400 leading-relaxed font-inter border-t border-white/5 pt-4">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-dark border-t border-white/5 py-12 px-4 md:px-8 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-magenta flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold font-outfit text-white">ReelVerse</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-gray-400 font-medium">
            <Link href="#templates" className="hover:text-white transition-colors">Templates</Link>
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">Library</Link>
            <Link href="/editor" className="hover:text-white transition-colors">Studio</Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} ReelVerse Inc. Crafted for digital creators worldwide.</p>
          <div className="flex items-center gap-4 text-gray-600">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-400 cursor-pointer">Cookies Settings</span>
          </div>
        </div>
      </footer>

      {/* SIGN IN MODAL */}
      <AnimatePresence>
        {showLoginModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md glass-panel border border-white/10 rounded-3xl p-8 relative shadow-2xl"
            >
              <button 
                onClick={() => setShowLoginModal(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white cursor-pointer"
              >
                <XIcon />
              </button>

              <div className="text-center mb-6">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-brand-purple to-brand-magenta flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold font-outfit text-white">Welcome back to ReelVerse</h3>
                <p className="text-xs text-gray-500 mt-1">Sign in to sync your templates and unlock premium export features</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="creator@studio.com"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl glass-input text-sm placeholder:text-gray-600"
                  />
                </div>

                <div className="relative">
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1.5">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl glass-input text-sm placeholder:text-gray-600"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-purple to-brand-magenta text-white font-bold text-sm shadow-lg shadow-brand-purple/20 hover:opacity-95 transition-all cursor-pointer mt-2"
                >
                  Sign In with Email
                </button>
              </form>

              <div className="relative my-6 text-center">
                <span className="absolute inset-x-0 top-2.5 border-t border-white/5" />
                <span className="relative z-10 px-3 bg-brand-dark-light text-xxs text-gray-500 font-bold uppercase">or continue with</span>
              </div>

              <button 
                onClick={() => {
                  setUserEmail("google.creator@gmail.com");
                  setIsLoggedIn(true);
                  setShowLoginModal(false);
                }}
                className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.743-.08-1.309-.178-1.87H12.24Z"/>
                </svg>
                Sign In with Google
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Quick helper icon components
function XIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
