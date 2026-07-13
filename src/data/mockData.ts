export interface Template {
  id: string;
  rvId: string; // E.g. RV-000001
  name: string;
  category: string;
  duration: string;
  mediaRequired: string;
  photos: number;
  videos: number;
  trending: boolean;
  popularity: number;
  previewUrl: string;
  song: string;
  mood: string;
  color: string;
  trendingScore: number;
  creator: {
    name: string;
    avatar: string;
    username: string;
    verified: boolean;
    rank: string;
    rating: number;
    uses: number;
  };
}

export interface CollageTemplate {
  id: string;
  name: string;
  type: string;
  aspectRatio: string;
  frames: number;
  previewClass: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
  category: string;
  audioUrl?: string;
}

export interface Referral {
  id: string;
  username: string;
  date: string;
  status: "Joined" | "Pending";
  rewardDays: number;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  unread: boolean;
  type: "creator" | "system" | "referral" | "collection";
}

export const CATEGORIES = [
  "Trending Reels", "Beat Sync", "Cinematic", "Aesthetic", "Couple", "Birthday",
  "Travel", "Fashion", "Lifestyle", "Food", "Business", "Product Promotion",
  "Wedding", "Festival", "College Memories", "Friendship", "Quotes",
  "Motivational", "Before & After", "Photo Dump", "Instagram Stories",
  "Carousel Posts", "YouTube Shorts", "Pinterest Pins"
];

export const TEMPLATES: Template[] = [
  {
    id: "reels-1",
    rvId: "RV-000001",
    name: "Cyberpunk Beat Sync",
    category: "Beat Sync",
    duration: "11s",
    mediaRequired: "9 Photos / 1 Video",
    photos: 9,
    videos: 1,
    trending: true,
    popularity: 142.8,
    previewUrl: "linear-gradient(135deg, #120024 0%, #4c058c 50%, #9d00c4 100%)",
    song: "Neon Nights (Speed Up)",
    mood: "Energetic",
    color: "Purple",
    trendingScore: 98,
    creator: { name: "NeonVibe", avatar: "🎨", username: "@neonvibe", verified: true, rank: "#12", rating: 4.9, uses: 124500 }
  },
  {
    id: "reels-2",
    rvId: "RV-000002",
    name: "Golden Hour Cinematic",
    category: "Cinematic",
    duration: "15s",
    mediaRequired: "0 Photos / 3 Videos",
    photos: 0,
    videos: 3,
    trending: true,
    popularity: 98.4,
    previewUrl: "linear-gradient(135deg, #2b1008 0%, #8c3b05 50%, #c47600 100%)",
    song: "Horizon Winds",
    mood: "Cinematic",
    color: "Orange",
    trendingScore: 92,
    creator: { name: "AeroLens", avatar: "📸", username: "@aerolens", verified: true, rank: "#45", rating: 4.8, uses: 89300 }
  },
  {
    id: "reels-3",
    rvId: "RV-000003",
    name: "Retro VHS Photo Dump",
    category: "Photo Dump",
    duration: "8s",
    mediaRequired: "18 Photos / 0 Videos",
    photos: 18,
    videos: 0,
    trending: true,
    popularity: 184.2,
    previewUrl: "linear-gradient(135deg, #0f1c24 0%, #055f8c 50%, #009dc4 100%)",
    song: "Synth Memory",
    mood: "Nostalgic",
    color: "Blue",
    trendingScore: 99,
    creator: { name: "VaporWhip", avatar: "📼", username: "@vaporwhip", verified: false, rank: "#88", rating: 4.5, uses: 142000 }
  },
  {
    id: "reels-4",
    rvId: "RV-000004",
    name: "Luxury Brand Showcase",
    category: "Product Promotion",
    duration: "12s",
    mediaRequired: "5 Photos / 2 Videos",
    photos: 5,
    videos: 2,
    trending: false,
    popularity: 45.1,
    previewUrl: "linear-gradient(135deg, #1a1a1a 0%, #3a3a3a 50%, #1a1a1a 100%)",
    song: "Chic Avenue",
    mood: "Luxury",
    color: "Black",
    trendingScore: 54,
    creator: { name: "EliteMedia", avatar: "💎", username: "@elitemedia", verified: true, rank: "#110", rating: 4.7, uses: 32100 }
  },
  {
    id: "reels-5",
    rvId: "RV-000005",
    name: "Minimalist Travel Journal",
    category: "Travel",
    duration: "24s",
    mediaRequired: "0 Photos / 6 Videos",
    photos: 0,
    videos: 6,
    trending: true,
    popularity: 120.5,
    previewUrl: "linear-gradient(135deg, #10241b 0%, #058c53 50%, #00c48a 100%)",
    song: "Wanderer Acoustic",
    mood: "Calm",
    color: "Green",
    trendingScore: 94,
    creator: { name: "Wanderlust", avatar: "✈️", username: "@wanderlust", verified: true, rank: "#18", rating: 4.9, uses: 110500 }
  },
  {
    id: "reels-6",
    rvId: "RV-000006",
    name: "Workout Motivation Split",
    category: "Motivational",
    duration: "10s",
    mediaRequired: "0 Photos / 4 Videos",
    photos: 0,
    videos: 4,
    trending: true,
    popularity: 76.9,
    previewUrl: "linear-gradient(135deg, #22030f 0%, #8c0533 50%, #c4004f 100%)",
    song: "Pulse Beat",
    mood: "Aggressive",
    color: "Red",
    trendingScore: 88,
    creator: { name: "FitPulse", avatar: "⚡", username: "@fitpulse", verified: false, rank: "#142", rating: 4.6, uses: 72000 }
  },
  {
    id: "reels-7",
    rvId: "RV-000007",
    name: "Aesthetic Cafe Morning",
    category: "Aesthetic",
    duration: "14s",
    mediaRequired: "5 Photos / 1 Video",
    photos: 5,
    videos: 1,
    trending: false,
    popularity: 38.2,
    previewUrl: "linear-gradient(135deg, #2c251e 0%, #7c5c43 50%, #b8977e 100%)",
    song: "Lofi Brew",
    mood: "Calm",
    color: "Brown",
    trendingScore: 42,
    creator: { name: "Roast&Brew", avatar: "☕", username: "@roastnbrew", verified: false, rank: "#230", rating: 4.4, uses: 31000 }
  },
  {
    id: "reels-8",
    rvId: "RV-000008",
    name: "Neon Glow Fashion Walk",
    category: "Fashion",
    duration: "9s",
    mediaRequired: "4 Photos / 0 Videos",
    photos: 4,
    videos: 0,
    trending: true,
    popularity: 110.3,
    previewUrl: "linear-gradient(135deg, #2e0854 0%, #7e22ce 50%, #ec4899 100%)",
    song: "Runway Bass",
    mood: "Luxurious",
    color: "Magenta",
    trendingScore: 90,
    creator: { name: "VogueVibe", avatar: "👠", username: "@voguevibe", verified: true, rank: "#36", rating: 4.8, uses: 99400 }
  }
];

export const COLLAGE_TEMPLATES: CollageTemplate[] = [
  { id: "col-1", name: "Premium Film Strip", type: "Film Strip", aspectRatio: "3:4", frames: 3, previewClass: "bg-gradient-to-r from-gray-900 to-black border-y-4 border-dashed border-gray-700" },
  { id: "col-2", name: "Instagram Puzzle Feed", type: "Puzzle Feed", aspectRatio: "9:16", frames: 9, previewClass: "grid grid-cols-3 grid-rows-3 gap-1 bg-purple-950/20" },
  { id: "col-3", name: "Luxury Editorial Magazine", type: "Magazine", aspectRatio: "4:5", frames: 2, previewClass: "bg-white text-black p-4 flex flex-col justify-between font-playfair" },
  { id: "col-4", name: "Polaroid Nostalgia Moodboard", type: "Polaroid", aspectRatio: "1:1", frames: 4, previewClass: "bg-gray-100 p-2 border shadow-lg rotate-[-2deg] rounded-sm" },
  { id: "col-5", name: "Vintage Scrapbook Journal", type: "Scrapbook", aspectRatio: "9:16", frames: 5, previewClass: "bg-[#f4ebd0] border border-amber-900/10 p-3 relative" },
  { id: "col-6", name: "Minimalist Editorial Grid", type: "Minimal", aspectRatio: "16:9", frames: 6, previewClass: "grid grid-cols-4 gap-2 bg-neutral-900" }
];

export const MUSIC_TRACKS: MusicTrack[] = [
  { id: "m-1", title: "Retro Future Wave", artist: "Neon Drift", duration: "0:30", category: "Trending Instagram Audio" },
  { id: "m-2", title: "Midnight Lo-fi Coffee", artist: "Chill Beats", duration: "0:45", category: "Lo-fi" },
  { id: "m-3", title: "Epic Cinematic Horizon", artist: "Ethereal Echoes", duration: "1:00", category: "Cinematic" },
  { id: "m-4", title: "Summer Roadtrip Sunset", artist: "Daydreamers", duration: "0:25", category: "Travel" },
  { id: "m-5", title: "Synth Bass Heartbeat", artist: "Club Velocity", duration: "0:15", category: "Beats" },
  { id: "m-6", title: "Soft Piano Romance", artist: "Vance & Ivory", duration: "0:40", category: "Romantic" }
];

export const NOTIFICATIONS: Notification[] = [
  { id: "not-1", title: "New Referral Joined! 🎉", body: "Creator @dan_visuals joined via your link. You earned 7 Days Pro Studio Premium!", timestamp: "10 mins ago", unread: true, type: "referral" },
  { id: "not-2", title: "Template Updated! ⚙️", body: "The Cinematic Sunset template you saved has been updated with a new beat sync engine.", timestamp: "2 hours ago", unread: true, type: "system" },
  { id: "not-3", title: "Trending Alert! 🔥", body: "@neonvibe just uploaded a new Cyberpunk Beat Sync template. Uses are growing 400%/hr.", timestamp: "1 day ago", unread: false, type: "creator" }
];

export const REFERRAL_HISTORY: Referral[] = [
  { id: "ref-1", username: "@dan_visuals", date: "2026-07-10", status: "Joined", rewardDays: 7 },
  { id: "ref-2", username: "@amanda_p", date: "2026-07-08", status: "Joined", rewardDays: 7 },
  { id: "ref-3", username: "@travel_lex", date: "2026-07-05", status: "Pending", rewardDays: 0 }
];

export const COLLECTIONS_PRESETS = [
  "My Favorites",
  "Wedding",
  "Couple",
  "Travel",
  "Business",
  "Fashion",
  "College",
  "Family"
];

// Restore missing properties
export const FONTS = [
  { name: "Poppins", class: "font-poppins" },
  { name: "Inter", class: "font-inter" },
  { name: "Outfit", class: "font-outfit" },
  { name: "DM Sans", class: "font-dmsans" },
  { name: "Montserrat", class: "font-montserrat" },
  { name: "Bebas Neue", class: "font-bebas" },
  { name: "Anton", class: "font-anton" },
  { name: "Playfair Display", class: "font-playfair" },
  { name: "League Spartan", class: "font-league" },
  { name: "Cormorant Garamond", class: "font-cormorant" }
];

export const EFFECTS = [
  { id: "eff-glow", name: "Neon Glow", type: "glow" },
  { id: "eff-blur", name: "Lens Blur", type: "blur" },
  { id: "eff-vhs", name: "VHS Glitch", type: "vhs" },
  { id: "eff-grain", name: "Film Grain", type: "grain" },
  { id: "eff-dust", name: "Vintage Dust", type: "dust" },
  { id: "eff-bokeh", name: "Soft Bokeh", type: "bokeh" },
  { id: "eff-leaks", name: "Light Leaks", type: "leaks" },
  { id: "eff-flash", name: "Camera Flash", type: "flash" },
  { id: "eff-sparkles", name: "Glimmer Sparkles", type: "sparkles" },
  { id: "eff-smoke", name: "Mystic Smoke", type: "smoke" }
];

export const FEATURED_CREATORS = [
  { name: "Sarah Jenkins", username: "@sarah_creates", followers: "420K", avatar: "👩‍🎨", category: "Fashion & Lifestyle" },
  { name: "Marcus Thorne", username: "@marcusthorne", followers: "890K", avatar: "👨‍📸", category: "Cinematic Travel" },
  { name: "Eliza Rivera", username: "@eliza_visuals", followers: "150K", avatar: "👩‍💻", category: "Aesthetic Reels" },
  { name: "Alex Kovan", username: "@kovan_beats", followers: "310K", avatar: "👨‍🎤", category: "Beat Sync & Audio" }
];

export const TESTIMONIALS = [
  { quote: "ReelVerse literally halved my editing time. The beat-sync templates are insane, my engagement is up 400%!", author: "Kelsie Vance", handle: "@kelsievance", role: "Fashion Influencer" },
  { quote: "The SCRL collage feature matches the exact luxury look I want for my brand. Clean, gorgeous interface.", author: "Julian Cole", handle: "@juliancole_design", role: "Creative Director" },
  { quote: "As a small creator with zero editing skills, the AI Reel Generator and smart templates saved my business.", author: "Amira Patel", handle: "@amirapatel_bakery", role: "Small Business Owner" }
];

export const FAQS = [
  { q: "How does the AI Beat Sync work?", a: "Simply upload your clips or photos, select any trending audio track, and our AI model will automatically analyze the audio transients and trim your media to snap perfectly onto the beat drops." },
  { q: "Can I export in 4K resolution?", a: "Yes, our Premium tier supports up to 4K resolution exports in MP4 formats, along with high-res PNG, JPG, and print-ready PDF formats." },
  { q: "Do I need technical skills to edit templates?", a: "No! ReelVerse is specifically designed to be easy for small creators. It is a drag-and-drop experience. Replacing media, typing custom text, and applying presets takes just a few clicks." },
  { q: "Is there a watermark on free downloads?", a: "Free tier exports include a subtle ReelVerse watermark. Upgrading to the Premium plan unlocks unlimited, completely watermark-free downloads." }
];
