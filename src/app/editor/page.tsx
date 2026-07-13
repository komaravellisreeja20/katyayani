"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Play, Pause, Music, User, Video, Image as ImageIcon, 
  Layers, Smile, Sliders, Type, RotateCw, Trash2, ArrowLeft,
  ChevronRight, Download, Wand2, RefreshCw, Volume2, Maximize2,
  Check, Info, Crop, ArrowRight, Eye, Film, Scissors, FastForward
} from "lucide-react";
import { FONTS, MUSIC_TRACKS, EFFECTS } from "@/data/mockData";

// Mock Stock Assets
const STOCK_VIDEOS = [
  { id: "vid-1", name: "Neon Tokyo Night Walk", color: "linear-gradient(135deg, #1d003b 0%, #7e12c2 100%)", type: "video" },
  { id: "vid-2", name: "Sunset Beach Waves", color: "linear-gradient(135deg, #421600 0%, #d67a2c 100%)", type: "video" },
  { id: "vid-3", name: "Cozy Aesthetic Cafe", color: "linear-gradient(135deg, #1c140a 0%, #876237 100%)", type: "video" },
  { id: "vid-4", name: "Cinematic Forest Mist", color: "linear-gradient(135deg, #021a0d 0%, #157342 100%)", type: "video" }
];

const STOCK_PHOTOS = [
  { id: "img-1", name: "Minimalist Loft", color: "#2e2e3a", type: "photo" },
  { id: "img-2", name: "Vintage Film Grain Shot", color: "#3c2c1e", type: "photo" },
  { id: "img-3", name: "Vibrant City neon", color: "#2b0a3d", type: "photo" },
  { id: "img-4", name: "Moody Ocean Horizon", color: "#14252f", type: "photo" }
];

const STICKERS = ["🌟", "✨", "🔥", "🚀", "⚡", "❤️", "☕", "🎞️", "📼", "🌈", "🕶️", "👑", "🎯"];
const FRAMES = [
  { id: "none", name: "No Frame", class: "" },
  { id: "polaroid", name: "Polaroid Border", class: "border-[16px] border-b-[44px] border-white shadow-2xl rounded-xs" },
  { id: "film", name: "Film Strip Style", class: "border-y-[12px] border-dashed border-zinc-800" },
  { id: "luxury", name: "Magazine Cover", class: "border border-amber-500/30 p-2 after:content-['VOGUE'] after:absolute after:top-6 after:left-0 after:right-0 after:text-center after:text-2xl after:font-playfair after:text-white/80" }
];

function EditorStudio() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get("templateId");
  const initialCollage = searchParams.get("collageType");
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Canvas Editor States
  const [aspectRatio, setAspectRatio] = useState<"9:16" | "1:1" | "4:5" | "16:9">("9:16");
  const [isPlaying, setIsPlaying] = useState(false);
  const [timelineProgress, setTimelineProgress] = useState(30); // Percentage
  const [activeMedia, setActiveMedia] = useState<any>(STOCK_VIDEOS[0]);
  
  // Custom Layer States
  const [textLayers, setTextLayers] = useState<Array<{
    id: string;
    text: string;
    font: string;
    color: string;
    fontSize: number;
    x: number; // percentage
    y: number; // percentage
  }>>([
    { id: "txt-1", text: "CREATING ART", font: "Bebas Neue", color: "#ffffff", fontSize: 32, x: 50, y: 35 },
    { id: "txt-2", text: "reels by reelverse", font: "Outfit", color: "#ec4899", fontSize: 14, x: 50, y: 48 }
  ]);
  const [selectedTextId, setSelectedTextId] = useState<string | null>("txt-1");
  const [stickerLayers, setStickerLayers] = useState<Array<{ id: string; emoji: string; x: number; y: number; scale: number }>>([
    { id: "stk-1", emoji: "✨", x: 25, y: 20, scale: 1.5 }
  ]);

  // Adjustments & Speed
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [speed, setSpeed] = useState(1.0);
  const [isReversed, setIsReversed] = useState(false);
  const [cropFactor, setCropFactor] = useState(100);
  const [rotationAngle, setRotationAngle] = useState(0);

  // Active Effects & Overlays
  const [activeEffects, setActiveEffects] = useState<string[]>(["eff-glow"]);
  const [activeFrame, setActiveFrame] = useState("none");
  const [opacityLevel, setOpacityLevel] = useState(100);

  // Active Music Track
  const [activeTrack, setActiveTrack] = useState<string>("m-1");
  const [trackPlaying, setTrackPlaying] = useState(false);
  
  // Active Navigation Toolbar Tab
  const [activeToolbar, setActiveToolbar] = useState<"media" | "text" | "music" | "effects" | "adjustments" | "stickers" | "ai">("media");

  // AI Prompt Tool states
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiOutputCaption, setAiOutputCaption] = useState("");
  const [aiOutputHashtags, setAiOutputHashtags] = useState("");
  const [aiGenerating, setAiGenerating] = useState(false);

  // Export Progress overlay
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportFormat, setExportFormat] = useState<"MP4" | "PNG" | "JPG" | "PDF">("MP4");
  const [exportQuality, setExportQuality] = useState<"1080p" | "4K">("1080p");

  // Initialize Audio Context on client mount
  useEffect(() => {
    audioRef.current = new Audio();
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Sync HTML5 video play/pause status with component state
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
    // Sync music playback state with timeline preview loop
    setTrackPlaying(isPlaying);
  }, [isPlaying, activeMedia]);

  // Sync Audio Track Playback
  useEffect(() => {
    if (!audioRef.current) return;

    const trackUrls: Record<string, string> = {
      "m-1": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      "m-2": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      "m-3": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      "m-4": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      "m-5": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
      "m-6": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    };

    const url = trackUrls[activeTrack];
    if (url) {
      if (audioRef.current.src !== url) {
        audioRef.current.src = url;
      }

      if (trackPlaying) {
        audioRef.current.play().catch(err => console.log("Audio play error:", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [activeTrack, trackPlaying]);

  // Sync collage parameters if redirecting from Collage selection
  useEffect(() => {
    if (initialCollage) {
      setActiveToolbar("media");
      if (initialCollage === "Magazine") {
        setActiveFrame("luxury");
        setAspectRatio("4:5");
        setTextLayers([
          { id: "txt-mag-1", text: "EDITORIAL", font: "Playfair Display", color: "#d97706", fontSize: 28, x: 50, y: 22 },
          { id: "txt-mag-2", text: "Aesthetic Journeys", font: "Cormorant Garamond", color: "#f5f5f4", fontSize: 18, x: 50, y: 78 }
        ]);
      } else if (initialCollage === "Polaroid") {
        setActiveFrame("polaroid");
        setAspectRatio("1:1");
        setTextLayers([
          { id: "txt-pol-1", text: "Summer Days '26", font: "Cormorant Garamond", color: "#222222", fontSize: 16, x: 50, y: 88 }
        ]);
        setActiveMedia(STOCK_PHOTOS[1]);
      } else if (initialCollage === "Film Strip") {
        setActiveFrame("film");
        setAspectRatio("9:16");
      }
    }
  }, [initialCollage]);

  // Simulated Time Track Tracker
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setTimelineProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 2;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Simulated AI Generator
  const generateAICreatives = () => {
    const promptText = aiPrompt.trim() || "Aesthetic Travel Vlog";
    if (!aiPrompt.trim()) {
      setAiPrompt("Aesthetic Travel Vlog");
    }
    setAiGenerating(true);
    setTimeout(() => {
      setAiGenerating(false);
      setAiOutputCaption(`“Lost in the details of this beautiful ${promptText.toLowerCase()} moment. Real-time rendering with #ReelVerse studio. 💫✨”`);
      setAiOutputHashtags(`#${promptText.replace(/\s+/g, '')} #Aesthetic #InstaReels #CreativeContent #SmallCreator #VNEditor`);
      
      // Auto adjust beat sync to aesthetic template
      setSpeed(1.2);
      setTextLayers(prev => [
        ...prev.filter(x => x.id !== "txt-ai"),
        { id: "txt-ai", text: promptText.toUpperCase(), font: "Outfit", color: "#ffffff", fontSize: 24, x: 50, y: 50 }
      ]);
      setSelectedTextId("txt-ai");
    }, 1800);
  };

  // Real Canvas-based Client-side Export Actions
  const triggerExport = async () => {
    setIsExporting(true);
    setExportProgress(10);
    
    // Create an offscreen canvas
    const canvas = document.createElement("canvas");
    
    // Set canvas dimensions based on resolution and aspect ratio
    const isUHD = exportQuality === "4K";
    const multiplier = isUHD ? 2 : 1;
    
    let baseW = 1080;
    let baseH = 1920;
    
    if (aspectRatio === "1:1") {
      baseW = 1080;
      baseH = 1080;
    } else if (aspectRatio === "4:5") {
      baseW = 1080;
      baseH = 1350;
    } else if (aspectRatio === "16:9") {
      baseW = 1920;
      baseH = 1080;
    }
    
    canvas.width = baseW * multiplier;
    canvas.height = baseH * multiplier;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setIsExporting(false);
      alert("Failed to render. Canvas 2D Context not supported.");
      return;
    }
    
    setExportProgress(30);

    const drawFallbackBg = () => {
      ctx.save();
      if (activeMedia.color && activeMedia.color.includes("gradient")) {
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, "#120024");
        grad.addColorStop(1, "#9d00c4");
        ctx.fillStyle = grad;
      } else {
        ctx.fillStyle = activeMedia.color || "#0b0714";
      }
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    };

    const drawOverlaysAndText = (progress: number) => {
      ctx.save();
      
      // VHS static lines
      if (activeEffects.includes("eff-vhs")) {
        ctx.fillStyle = "rgba(138, 43, 226, 0.04)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = multiplier;
        for (let i = 0; i < canvas.height; i += 6 * multiplier) {
          ctx.beginPath();
          ctx.moveTo(0, i);
          ctx.lineTo(canvas.width, i);
          ctx.stroke();
        }
      }
      
      // Film grain noise
      if (activeEffects.includes("eff-grain")) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
        for (let i = 0; i < 3000 * multiplier; i++) {
          const rx = Math.random() * canvas.width;
          const ry = Math.random() * canvas.height;
          ctx.fillRect(rx, ry, 1.5 * multiplier, 1.5 * multiplier);
        }
      }
      
      // Light leaks gradient
      if (activeEffects.includes("eff-leaks")) {
        const grad = ctx.createRadialGradient(canvas.width, 0, 10, canvas.width, 0, canvas.width * 0.75);
        grad.addColorStop(0, "rgba(236, 72, 153, 0.3)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      // Frames Layout Borders
      if (activeFrame === "polaroid") {
        const border = canvas.width * 0.05;
        const bottomBorder = canvas.width * 0.15;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, border);
        ctx.fillRect(0, 0, border, canvas.height);
        ctx.fillRect(canvas.width - border, 0, border, canvas.height);
        ctx.fillRect(0, canvas.height - bottomBorder, canvas.width, bottomBorder);
        
        ctx.strokeStyle = "rgba(0,0,0,0.12)";
        ctx.lineWidth = 2 * multiplier;
        ctx.strokeRect(border, border, canvas.width - 2 * border, canvas.height - border - bottomBorder);
      } else if (activeFrame === "film") {
        const border = canvas.width * 0.04;
        ctx.fillStyle = "#18181b";
        ctx.fillRect(0, 0, canvas.width, border);
        ctx.fillRect(0, canvas.height - border, canvas.width, border);
        
        ctx.fillStyle = "#3f3f46";
        const tickWidth = border * 0.5;
        const tickHeight = border * 0.3;
        for (let x = 10; x < canvas.width; x += border * 1.5) {
          ctx.fillRect(x, (border - tickHeight) / 2, tickWidth, tickHeight);
          ctx.fillRect(x, canvas.height - border + (border - tickHeight) / 2, tickWidth, tickHeight);
        }
      } else if (activeFrame === "luxury") {
        const border = canvas.width * 0.03;
        ctx.strokeStyle = "rgba(217, 119, 6, 0.4)";
        ctx.lineWidth = 2 * multiplier;
        ctx.strokeRect(border, border, canvas.width - 2 * border, canvas.height - 2 * border);
        
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.font = `italic bold ${canvas.width * 0.08}px Georgia, serif`;
        ctx.textAlign = "center";
        ctx.fillText("VOGUE", canvas.width / 2, canvas.height * 0.15);
      }
      
      // Sticker overlays
      stickerLayers.forEach(st => {
        ctx.save();
        const sx = (st.x / 100) * canvas.width;
        const sy = (st.y / 100) * canvas.height;
        ctx.translate(sx, sy);
        ctx.font = `${36 * st.scale * multiplier * (canvas.height / 1000)}px Arial`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(st.emoji, 0, 0);
        ctx.restore();
      });
      
      // Text layers
      textLayers.forEach(t => {
        ctx.save();
        const tx = (t.x / 100) * canvas.width;
        const ty = (t.y / 100) * canvas.height;
        ctx.translate(tx, ty);
        
        const scaleFactor = canvas.height / 600;
        const finalSize = t.fontSize * scaleFactor;
        
        ctx.font = `bold ${finalSize}px "${t.font || "Outfit"}", sans-serif`;
        ctx.fillStyle = t.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(t.text, 0, 0);
        ctx.restore();
      });
      
      // Watermark
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.font = `${canvas.width * 0.025}px sans-serif`;
      ctx.textAlign = "right";
      ctx.fillText("Made on ReelVerse", canvas.width - 20, canvas.height - 20);
      
      ctx.restore();
    };

    const drawCanvasFrame = (progress: number): Promise<void> => {
      return new Promise((resolveFrame) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (activeMedia.url) {
          if (activeMedia.type === "video" && videoRef.current) {
            ctx.save();
            ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
            
            const videoRatio = videoRef.current.videoWidth / videoRef.current.videoHeight || 16/9;
            const canvasRatio = canvas.width / canvas.height;
            let drawWidth = canvas.width;
            let drawHeight = canvas.height;
            let offsetX = 0;
            let offsetY = 0;
            
            if (videoRatio > canvasRatio) {
              drawWidth = canvas.height * videoRatio;
              offsetX = (canvas.width - drawWidth) / 2;
            } else {
              drawHeight = canvas.width / videoRatio;
              offsetY = (canvas.height - drawHeight) / 2;
            }
            
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate((rotationAngle * Math.PI) / 180);
            const zoom = cropFactor / 100;
            ctx.scale(zoom, zoom);
            ctx.translate(-canvas.width / 2, -canvas.height / 2);
            
            ctx.drawImage(videoRef.current, offsetX, offsetY, drawWidth, drawHeight);
            ctx.restore();
            
            drawOverlaysAndText(progress);
            resolveFrame();
          } else {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.src = activeMedia.url;
            img.onload = () => {
              ctx.save();
              ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
              
              const imgRatio = img.width / img.height;
              const canvasRatio = canvas.width / canvas.height;
              let drawWidth = canvas.width;
              let drawHeight = canvas.height;
              let offsetX = 0;
              let offsetY = 0;
              
              if (imgRatio > canvasRatio) {
                drawWidth = canvas.height * imgRatio;
                offsetX = (canvas.width - drawWidth) / 2;
              } else {
                drawHeight = canvas.width / imgRatio;
                offsetY = (canvas.height - drawHeight) / 2;
              }
              
              ctx.translate(canvas.width / 2, canvas.height / 2);
              ctx.rotate((rotationAngle * Math.PI) / 180);
              const zoom = cropFactor / 100;
              ctx.scale(zoom, zoom);
              ctx.translate(-canvas.width / 2, -canvas.height / 2);
              
              ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
              ctx.restore();
              
              drawOverlaysAndText(progress);
              resolveFrame();
            };
            img.onerror = () => {
              drawFallbackBg();
              drawOverlaysAndText(progress);
              resolveFrame();
            };
          }
        } else {
          drawFallbackBg();
          drawOverlaysAndText(progress);
          resolveFrame();
        }
      });
    };

    try {
      if (exportFormat === "MP4") {
        setExportProgress(40);
        // Video recording block
        const stream = canvas.captureStream(30);
        
        let mimeType = "video/webm;codecs=vp9";
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          mimeType = "video/webm;codecs=vp8";
          if (!MediaRecorder.isTypeSupported(mimeType)) {
            mimeType = "video/webm";
            if (!MediaRecorder.isTypeSupported(mimeType)) {
              mimeType = "";
            }
          }
        }
        
        const mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
        const chunks: Blob[] = [];
        
        mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        };
        
        mediaRecorder.onstop = () => {
          setExportProgress(95);
          const blob = new Blob(chunks, { type: mimeType || "video/webm" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `reelverse_render_${Date.now()}.webm`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          
          setExportProgress(100);
          setTimeout(() => {
            setIsExporting(false);
            alert("Video successfully generated and downloaded client-side! (Exported as WebM format suitable for Instagram uploads)");
          }, 500);
        };
        
        mediaRecorder.start();
        
        // Record 3 seconds (90 frames at 30fps)
        let framesCount = 90;
        let currentFrame = 0;
        
        const renderLoop = async () => {
          if (currentFrame >= framesCount) {
            mediaRecorder.stop();
            return;
          }
          
          const progressVal = (currentFrame / framesCount) * 100;
          setExportProgress(Math.floor(40 + (progressVal * 0.5)));
          
          await drawCanvasFrame(progressVal);
          
          currentFrame++;
          setTimeout(renderLoop, 1000 / 30);
        };
        
        renderLoop();
        
      } else {
        // Image formats: PNG, JPG, or PDF
        await drawCanvasFrame(100);
        setExportProgress(80);
        
        let fileUrl = "";
        let fileName = `reelverse_export_${Date.now()}`;
        
        if (exportFormat === "PNG") {
          fileUrl = canvas.toDataURL("image/png");
          fileName += ".png";
        } else if (exportFormat === "JPG") {
          fileUrl = canvas.toDataURL("image/jpeg", 0.9);
          fileName += ".jpg";
        } else if (exportFormat === "PDF") {
          // Fallback simple PDF format simulation (download as high-res image representing a print layout)
          fileUrl = canvas.toDataURL("image/png");
          fileName += ".pdf.png";
        }
        
        const a = document.createElement("a");
        a.href = fileUrl;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        setExportProgress(100);
        setTimeout(() => {
          setIsExporting(false);
          alert(`Successfully generated and downloaded your ${exportFormat} file!`);
        }, 500);
      }
    } catch (err) {
      console.error(err);
      setIsExporting(false);
      alert("Error generating the file. Make sure you are using valid media assets.");
    }
  };

  // Toggle active visual effects
  const toggleEffect = (id: string) => {
    setActiveEffects(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Canvas adjustments string
  const canvasFilterStyle = {
    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) ${activeEffects.includes("eff-blur") ? "blur(3px)" : ""} ${activeEffects.includes("eff-glow") ? "drop-shadow(0 0 10px rgba(168, 85, 247, 0.4))" : ""}`,
    transform: `rotate(${rotationAngle}deg) scale(${cropFactor / 100})`,
    transition: "all 0.1s ease"
  };

  // Selection styling helper for text box
  const selectedTextLayer = textLayers.find(t => t.id === selectedTextId);

  return (
    <div className="min-h-screen bg-[#07040d] text-gray-200 flex flex-col font-sans overflow-hidden">
      
      {/* HEADER BAR */}
      <header className="h-14 border-b border-white/5 bg-brand-dark px-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <button className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer">
              <ArrowLeft className="h-4 w-4" />
            </button>
          </Link>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-brand-purple/20 text-brand-purple-light text-[10px] font-bold uppercase tracking-wider">
              Studio Canvas
            </span>
            <h1 className="text-sm font-bold text-gray-100 hidden sm:inline-block">
              {templateId ? `Editing: ${templateId}` : "Untitled Studio Project"}
            </h1>
          </div>
        </div>

        {/* Top Playback controls */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-bold flex items-center gap-1.5 text-gray-200 cursor-pointer"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            {isPlaying ? "Pause Canvas" : "Preview Loop"}
          </button>

          <span className="text-[11px] text-gray-500 font-mono hidden md:inline-block">
            Timeline: {(timelineProgress / 10).toFixed(1)}s / 12.0s
          </span>
        </div>

        {/* Action button */}
        <button 
          onClick={triggerExport}
          className="px-4.5 py-1.5 rounded-xl bg-gradient-to-r from-brand-purple to-brand-magenta text-white text-xs font-bold hover:shadow-lg hover:shadow-brand-purple/10 flex items-center gap-1 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" /> Export Render
        </button>
      </header>

      {templateId && (
        <div className="bg-brand-purple/20 border-b border-brand-purple/35 px-4 py-2.5 text-xxs text-brand-purple-light flex items-center justify-between z-10 font-sans">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand-neon animate-pulse" />
            <span>Remixing Shared Template: <strong>{templateId}</strong>. Replace video loops/photos in the Left Panel to recreate this edit in under 60 seconds!</span>
          </div>
          <span className="bg-brand-purple text-white px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider">
            Shared Remix Mode
          </span>
        </div>
      )}

      {/* CORE WORKSPACE */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* COLUMN 1: LEFT TOOLBAR SELECTION TABS */}
        <div className="w-full md:w-[320px] border-b md:border-b-0 md:border-r border-white/5 bg-brand-dark flex flex-col overflow-hidden">
          {/* Navigation icons inside panel */}
          <div className="flex items-center gap-1.5 border-b border-white/5 p-2 overflow-x-auto scrollbar-none">
            {[
              { id: "media", label: "Media", icon: ImageIcon },
              { id: "text", label: "Text Editor", icon: Type },
              { id: "music", label: "Music", icon: Music },
              { id: "effects", label: "FX Filters", icon: Sparkles },
              { id: "adjustments", label: "Adjust", icon: Sliders },
              { id: "stickers", label: "Stickers", icon: Smile },
              { id: "ai", label: "AI tools", icon: Wand2 }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveToolbar(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xxs font-bold flex flex-col items-center gap-1 cursor-pointer whitespace-nowrap transition-all ${
                    activeToolbar === tab.id 
                      ? "bg-brand-purple/20 border border-brand-purple/30 text-brand-purple-light"
                      : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* ACTIVE TOOL PANEL CONTENT */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs">
            
            {/* SUB-PANEL: MEDIA UPLOAD & STOCK LIST */}
            {activeToolbar === "media" && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-extrabold text-sm text-gray-200">Library Clips</h3>
                  <p className="text-gray-500 text-[10px] mt-0.5">Select a motion loop or photograph to base your canvas on.</p>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Stock Footage Loops</span>
                  <div className="grid grid-cols-2 gap-2">
                    {STOCK_VIDEOS.map(video => (
                      <button
                        key={video.id}
                        onClick={() => setActiveMedia(video)}
                        className={`h-16 rounded-xl relative overflow-hidden p-2 flex flex-col justify-end border transition-all ${
                          activeMedia.id === video.id ? "border-brand-purple ring-2 ring-brand-purple/25" : "border-white/5 hover:border-white/20"
                        }`}
                        style={{ background: video.color }}
                      >
                        <span className="text-[8px] bg-black/60 px-1 rounded absolute top-1 right-1 text-gray-400 font-mono">0:15</span>
                        <p className="text-[9px] text-white font-semibold text-left truncate w-full">{video.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Scenic Base Photos</span>
                  <div className="grid grid-cols-2 gap-2">
                    {STOCK_PHOTOS.map(photo => (
                      <button
                        key={photo.id}
                        onClick={() => setActiveMedia(photo)}
                        className={`h-16 rounded-xl relative overflow-hidden p-2 flex flex-col justify-end border transition-all ${
                          activeMedia.id === photo.id ? "border-brand-purple ring-2 ring-brand-purple/25" : "border-white/5 hover:border-white/20"
                        }`}
                        style={{ backgroundColor: photo.color }}
                      >
                        <span className="text-[8px] bg-black/60 px-1 rounded absolute top-1 right-1 text-gray-400">Photo</span>
                        <p className="text-[9px] text-white font-semibold text-left truncate w-full">{photo.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Simulated Custom File Upload */}
                <div className="pt-2">
                  <label className="w-full py-3 rounded-xl border border-dashed border-white/10 hover:border-brand-purple/50 bg-white/5 text-center flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors">
                    <Video className="h-5 w-5 text-gray-500" />
                    <span className="text-[10px] font-bold text-gray-400">Upload Creator Assets</span>
                    <span className="text-[8px] text-gray-600">Supports MP4, MOV, PNG, JPG</span>
                    <input 
                      type="file" 
                      className="hidden" 
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const localUrl = URL.createObjectURL(file);
                          const isVideo = file.type.startsWith("video/");
                          setActiveMedia({
                            id: "user-upload-" + Date.now(),
                            name: file.name,
                            url: localUrl,
                            type: isVideo ? "video" : "photo"
                          });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            )}

            {/* SUB-PANEL: TEXT LAYERS & TYPOGRAPHY */}
            {activeToolbar === "text" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-extrabold text-sm text-gray-200">Typography Tools</h3>
                  <button 
                    onClick={() => {
                      const newT = {
                        id: `txt-${Date.now()}`,
                        text: "CUSTOM TEXT",
                        font: "Poppins",
                        color: "#ffffff",
                        fontSize: 24,
                        x: 50,
                        y: 50
                      };
                      setTextLayers([...textLayers, newT]);
                      setSelectedTextId(newT.id);
                    }}
                    className="px-2.5 py-1 rounded bg-brand-purple hover:bg-brand-purple-light text-white text-[9px] font-bold transition-colors cursor-pointer"
                  >
                    + Add Layer
                  </button>
                </div>

                {/* Edit Text content if selected */}
                {selectedTextLayer ? (
                  <div className="space-y-3.5 bg-white/5 p-3 rounded-xl border border-white/5">
                    <div>
                      <label className="text-[9px] text-gray-500 font-bold block mb-1">EDITING LAYER TEXT</label>
                      <input 
                        type="text"
                        value={selectedTextLayer.text}
                        onChange={(e) => {
                          setTextLayers(prev => prev.map(t => t.id === selectedTextId ? { ...t, text: e.target.value } : t));
                        }}
                        className="w-full px-3 py-2 rounded-lg bg-black border border-white/10 text-xs text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {/* Font selector */}
                      <div>
                        <label className="text-[9px] text-gray-500 font-bold block mb-1">FONT TYPE</label>
                        <select
                          value={selectedTextLayer.font}
                          onChange={(e) => {
                            setTextLayers(prev => prev.map(t => t.id === selectedTextId ? { ...t, font: e.target.value } : t));
                          }}
                          className="w-full px-2 py-2 rounded-lg bg-black border border-white/10 text-[10px]"
                        >
                          {FONTS.map(f => (
                            <option key={f.name} value={f.name}>{f.name}</option>
                          ))}
                        </select>
                      </div>

                      {/* Font size */}
                      <div>
                        <label className="text-[9px] text-gray-500 font-bold block mb-1">FONT SIZE</label>
                        <input 
                          type="number"
                          value={selectedTextLayer.fontSize}
                          onChange={(e) => {
                            setTextLayers(prev => prev.map(t => t.id === selectedTextId ? { ...t, fontSize: Number(e.target.value) } : t));
                          }}
                          className="w-full px-3 py-2 rounded-lg bg-black border border-white/10 text-xs text-white"
                        />
                      </div>
                    </div>

                    {/* Color Presets */}
                    <div>
                      <label className="text-[9px] text-gray-500 font-bold block mb-1">COLOR PALETTE</label>
                      <div className="flex gap-1.5 flex-wrap">
                        {["#ffffff", "#ff007f", "#ec4899", "#a855f7", "#3b82f6", "#10b981", "#fbbf24", "#ef4444"].map(c => (
                          <button
                            key={c}
                            onClick={() => {
                              setTextLayers(prev => prev.map(t => t.id === selectedTextId ? { ...t, color: c } : t));
                            }}
                            className="h-5.5 w-5.5 rounded-full border border-white/10"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Draggable position adjustments */}
                    <div className="grid grid-cols-2 gap-2 text-xxs text-gray-400">
                      <div>
                        <span>X Offset ({selectedTextLayer.x}%)</span>
                        <input 
                          type="range" min="10" max="90" 
                          value={selectedTextLayer.x}
                          onChange={(e) => {
                            setTextLayers(prev => prev.map(t => t.id === selectedTextId ? { ...t, x: Number(e.target.value) } : t));
                          }}
                          className="w-full accent-brand-purple"
                        />
                      </div>
                      <div>
                        <span>Y Offset ({selectedTextLayer.y}%)</span>
                        <input 
                          type="range" min="10" max="90" 
                          value={selectedTextLayer.y}
                          onChange={(e) => {
                            setTextLayers(prev => prev.map(t => t.id === selectedTextId ? { ...t, y: Number(e.target.value) } : t));
                          }}
                          className="w-full accent-brand-purple"
                        />
                      </div>
                    </div>

                    {/* Trash Layer */}
                    <button 
                      onClick={() => {
                        setTextLayers(prev => prev.filter(t => t.id !== selectedTextId));
                        setSelectedTextId(null);
                      }}
                      className="w-full py-1.5 rounded bg-red-950/40 hover:bg-red-900 border border-red-500/20 text-red-400 font-semibold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove Text Layer
                    </button>
                  </div>
                ) : (
                  <div className="py-6 text-center text-gray-500">
                    No text layer selected. Click on a text layer in the canvas or add one above.
                  </div>
                )}

                {/* Typography Layer Selection List */}
                <div className="space-y-2">
                  <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">Active Text Layers</span>
                  <div className="space-y-1.5">
                    {textLayers.map(t => (
                      <button
                        key={t.id}
                        onClick={() => setSelectedTextId(t.id)}
                        className={`w-full p-2.5 rounded-lg border text-left flex justify-between items-center transition-all ${
                          selectedTextId === t.id ? "bg-brand-purple/10 border-brand-purple text-brand-purple-light" : "bg-white/5 border-white/5 text-gray-400"
                        }`}
                      >
                        <span className="truncate font-semibold text-xxs font-mono">&ldquo;{t.text}&rdquo;</span>
                        <span className="text-[8px] bg-white/5 px-1.5 py-0.5 rounded font-sans">{t.font}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SUB-PANEL: MUSIC TRACK CONTROLS */}
            {activeToolbar === "music" && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-extrabold text-sm text-gray-200">Soundtrack Library</h3>
                  <p className="text-gray-500 text-[10px] mt-0.5">Select a viral Instagram audio beat, lo-fi jam, or cinematic track.</p>
                </div>

                <div className="space-y-2">
                  {MUSIC_TRACKS.map(track => (
                    <div 
                      key={track.id}
                      className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                        activeTrack === track.id ? "bg-brand-purple/10 border-brand-purple" : "bg-white/5 border-white/5"
                      }`}
                    >
                      <div className="space-y-0.5 text-left max-w-[170px]">
                        <p className="font-bold text-gray-200 truncate">{track.title}</p>
                        <p className="text-[10px] text-gray-500 truncate">{track.artist} • {track.category}</p>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setActiveTrack(track.id);
                            setTrackPlaying(prev => activeTrack === track.id ? !prev : true);
                          }}
                          className={`h-8 w-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                            activeTrack === track.id && trackPlaying ? "bg-brand-neon text-white" : "bg-white/10 text-gray-300 hover:bg-white/20"
                          }`}
                        >
                          {activeTrack === track.id && trackPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Volume slider */}
                <div className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-2">
                  <div className="flex justify-between items-center text-xxs text-gray-400">
                    <span className="flex items-center gap-1"><Volume2 className="h-3.5 w-3.5" /> Music Track Volume</span>
                    <span className="font-mono">85%</span>
                  </div>
                  <input type="range" className="w-full accent-brand-purple" defaultValue="85" />
                </div>
              </div>
            )}

            {/* SUB-PANEL: EFFECTS & FILM FILTERS */}
            {activeToolbar === "effects" && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-extrabold text-sm text-gray-200">FX Filters & Overlays</h3>
                  <p className="text-gray-500 text-[10px] mt-0.5">Toggle cinematic glows, VHS static, blur filters, or light leak frames.</p>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block font-mono">Special Overlay FX</span>
                  <div className="grid grid-cols-2 gap-2">
                    {EFFECTS.map(fx => (
                      <button
                        key={fx.id}
                        onClick={() => toggleEffect(fx.id)}
                        className={`py-3 px-2 rounded-xl text-center font-bold border transition-all cursor-pointer ${
                          activeEffects.includes(fx.id)
                            ? "bg-brand-purple/20 border-brand-purple text-brand-purple-light"
                            : "bg-white/5 border-white/5 text-gray-400 hover:text-white"
                        }`}
                      >
                        {fx.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Frames presets selection */}
                <div className="space-y-3">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block font-mono">Frame Layout Borders</span>
                  <div className="space-y-1.5">
                    {FRAMES.map(fr => (
                      <button
                        key={fr.id}
                        onClick={() => setActiveFrame(fr.id)}
                        className={`w-full p-2.5 rounded-lg border text-left flex justify-between items-center transition-all cursor-pointer ${
                          activeFrame === fr.id ? "bg-brand-purple/10 border-brand-purple text-brand-purple-light" : "bg-white/5 border-white/5 text-gray-400"
                        }`}
                      >
                        <span>{fr.name}</span>
                        {activeFrame === fr.id && <Check className="h-4 w-4 text-brand-neon" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SUB-PANEL: CONTRAST, BRIGHTNESS & SPEED */}
            {activeToolbar === "adjustments" && (
              <div className="space-y-4.5">
                <div>
                  <h3 className="font-extrabold text-sm text-gray-200">Fine Adjustments</h3>
                  <p className="text-gray-500 text-[10px] mt-0.5">Tweak color details, cropping, scale ratios, and motion speed controls.</p>
                </div>

                {/* Brightness, Contrast, Saturation sliders */}
                <div className="space-y-4 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xxs text-gray-400">
                      <span>Brightness</span>
                      <span className="font-mono">{brightness}%</span>
                    </div>
                    <input 
                      type="range" min="50" max="150" 
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="w-full accent-brand-purple"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xxs text-gray-400">
                      <span>Contrast</span>
                      <span className="font-mono">{contrast}%</span>
                    </div>
                    <input 
                      type="range" min="50" max="150" 
                      value={contrast}
                      onChange={(e) => setContrast(Number(e.target.value))}
                      className="w-full accent-brand-purple"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xxs text-gray-400">
                      <span>Saturation</span>
                      <span className="font-mono">{saturation}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="200" 
                      value={saturation}
                      onChange={(e) => setSaturation(Number(e.target.value))}
                      className="w-full accent-brand-purple"
                    />
                  </div>
                </div>

                {/* Zoom, Crop, Rotation parameters */}
                <div className="space-y-4 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xxs text-gray-400">
                      <span>Scale / Crop factor</span>
                      <span className="font-mono">{cropFactor}%</span>
                    </div>
                    <input 
                      type="range" min="80" max="180" 
                      value={cropFactor}
                      onChange={(e) => setCropFactor(Number(e.target.value))}
                      className="w-full accent-brand-purple"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xxs text-gray-400">
                      <span>Rotate Angle</span>
                      <span className="font-mono">{rotationAngle}°</span>
                    </div>
                    <input 
                      type="range" min="-180" max="180" 
                      value={rotationAngle}
                      onChange={(e) => setRotationAngle(Number(e.target.value))}
                      className="w-full accent-brand-purple"
                    />
                  </div>
                </div>

                {/* Speed Controller & Reversing */}
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-3.5">
                  <div className="flex items-center justify-between text-xxs text-gray-400">
                    <span className="flex items-center gap-1"><FastForward className="h-3.5 w-3.5" /> Video Speed</span>
                    <span className="font-mono font-bold text-brand-purple-light">{speed}x</span>
                  </div>

                  <div className="flex gap-1.5">
                    {[0.5, 1.0, 1.5, 2.0, 4.0].map(s => (
                      <button
                        key={s}
                        onClick={() => setSpeed(s)}
                        className={`flex-1 py-1.5 rounded-lg font-mono text-[10px] font-bold border transition-all cursor-pointer ${
                          speed === s 
                            ? "bg-brand-purple text-white border-brand-purple"
                            : "bg-black border-white/5 text-gray-400"
                        }`}
                      >
                        {s}x
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 pt-3.5 text-xxs text-gray-400">
                    <span>Reverse Audio/Video Track</span>
                    <button 
                      onClick={() => setIsReversed(!isReversed)}
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${isReversed ? "bg-brand-purple" : "bg-white/10"}`}
                    >
                      <div className={`h-4 w-4 rounded-full bg-white transition-transform ${isReversed ? "translate-x-4" : "translate-x-0"}`} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-PANEL: STICKERS, GIFS, EMOJIS */}
            {activeToolbar === "stickers" && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-extrabold text-sm text-gray-200">Creative Overlays</h3>
                  <p className="text-gray-500 text-[10px] mt-0.5">Add playful emojis, sparks, or custom design frames on top of your timeline.</p>
                </div>

                <div className="space-y-3 bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Emoji Stickers Presets</span>
                  <div className="grid grid-cols-5 gap-2.5 text-lg justify-items-center">
                    {STICKERS.map(stk => (
                      <button
                        key={stk}
                        onClick={() => {
                          const newS = {
                            id: `stk-${Date.now()}`,
                            emoji: stk,
                            x: Math.floor(Math.random() * 60) + 20,
                            y: Math.floor(Math.random() * 60) + 20,
                            scale: 1.2
                          };
                          setStickerLayers([...stickerLayers, newS]);
                        }}
                        className="h-9 w-9 rounded-lg bg-black border border-white/5 hover:border-brand-purple flex items-center justify-center hover:scale-105 transition-all cursor-pointer"
                      >
                        {stk}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active Stickers list */}
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Active Stickers Count ({stickerLayers.length})</span>
                  <div className="space-y-1.5">
                    {stickerLayers.map(st => (
                      <div key={st.id} className="p-2.5 bg-white/5 border border-white/5 rounded-lg flex items-center justify-between text-xs">
                        <span className="text-lg">{st.emoji} Sticker Layer</span>
                        
                        <div className="flex items-center gap-1.5">
                          <button 
                            onClick={() => {
                              setStickerLayers(prev => prev.filter(x => x.id !== st.id));
                            }}
                            className="p-1 text-red-500 hover:bg-red-500/10 rounded"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SUB-PANEL: AI ASSISTANT CONTENT CREATOR */}
            {activeToolbar === "ai" && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-extrabold text-sm text-gray-200">AI Creative Assistant</h3>
                  <p className="text-gray-500 text-[10px] mt-0.5">Type your creative vibe below and let AI construct templates, hashtags, captions, and sync configurations automatically.</p>
                </div>

                <div className="space-y-3">
                  <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Describe your Reels Theme</label>
                  <div className="relative">
                    <input 
                      type="text"
                      placeholder="e.g. Autumn trip in Paris, Cafe vlog"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      className="w-full px-3 py-2.5 pr-8 rounded-xl glass-input text-xs"
                    />
                    <button 
                      onClick={generateAICreatives}
                      disabled={aiGenerating}
                      className="absolute right-2 top-2 h-6 w-6 rounded-lg bg-brand-purple hover:bg-brand-purple-light flex items-center justify-center text-white cursor-pointer"
                    >
                      {aiGenerating ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Wand2 className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>

                {/* AI Generative outputs */}
                <AnimatePresence>
                  {(aiOutputCaption || aiGenerating) && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3.5 bg-brand-purple/10 border border-brand-purple/20 p-4 rounded-xl"
                    >
                      {aiGenerating ? (
                        <div className="space-y-2 py-4 text-center text-gray-400 text-xxs font-semibold">
                          <Sparkles className="h-6 w-6 text-brand-purple mx-auto animate-spin mb-1" />
                          AI model is optimizing beat synching, generating thumbnail, and framing captions...
                        </div>
                      ) : (
                        <>
                          <div className="space-y-1">
                            <span className="text-[8px] text-brand-purple-light font-bold uppercase tracking-wider block">AI GENERATED INSTAGRAM CAPTION</span>
                            <p className="text-xxs text-gray-300 leading-relaxed font-serif bg-black/40 p-2.5 rounded-lg border border-white/5">
                              {aiOutputCaption}
                            </p>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[8px] text-brand-purple-light font-bold uppercase tracking-wider block">RECOMMENDED INSTAGRAM HASHTAGS</span>
                            <p className="text-xxs text-brand-purple-light font-mono bg-black/40 p-2.5 rounded-lg border border-white/5">
                              {aiOutputHashtags}
                            </p>
                          </div>

                          <div className="border-t border-brand-purple/10 pt-2 flex items-center justify-between text-xxs text-gray-400">
                            <span>Thumbnail Generated</span>
                            <span className="px-2 py-0.5 rounded bg-brand-neon/20 text-brand-neon text-[9px] font-bold">4K High-Res</span>
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

          </div>
        </div>

        {/* COLUMN 2: CENTER CANVAS & TIMELINE */}
        <div className="flex-1 bg-[#0b0714] p-6 flex flex-col justify-between overflow-hidden relative">
          
          {/* Active Canvas Ratios & Info bar */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-4 z-10">
            <span className="font-mono">Output Dimensions: {aspectRatio === "9:16" ? "1080 x 1920 px (Reel)" : aspectRatio === "1:1" ? "1080 x 1080 px (Square)" : aspectRatio === "4:5" ? "1080 x 1350 px (Post)" : "1920 x 1080 px (Landscape)"}</span>
            
            <div className="flex items-center gap-1 bg-black/40 px-3 py-1.5 rounded-xl border border-white/5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-neon animate-pulse" />
              <span className="text-[10px] text-gray-300">Live WebGL Preview</span>
            </div>
          </div>

          {/* MAIN VIDEO PHONE VIEW CANVAS CONTAINER */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden my-2">
            
            {/* Canvas Outer Shell */}
            <div 
              className={`relative overflow-hidden transition-all duration-300 flex items-center justify-center bg-black border border-white/10 shadow-2xl ${
                aspectRatio === "9:16" 
                  ? "w-[240px] sm:w-[280px] h-[420px] sm:h-[490px] rounded-3xl" 
                  : aspectRatio === "1:1" 
                    ? "w-[280px] sm:w-[360px] h-[280px] sm:h-[360px] rounded-2xl" 
                    : aspectRatio === "4:5"
                      ? "w-[260px] sm:w-[320px] h-[325px] sm:h-[400px] rounded-2xl"
                      : "w-[360px] sm:w-[480px] h-[202px] sm:h-[270px] rounded-2xl"
              }`}
            >
              
              {/* Dynamic Video background rendering with applied CSS filters */}
              {activeMedia.url ? (
                activeMedia.type === "video" ? (
                  <video
                    ref={videoRef}
                    src={activeMedia.url}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    style={canvasFilterStyle}
                  />
                ) : (
                  <img
                    src={activeMedia.url}
                    alt={activeMedia.name}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    style={canvasFilterStyle}
                  />
                )
              ) : (
                <div 
                  className="absolute inset-0 z-0 select-none flex items-center justify-center"
                  style={{
                    background: activeMedia.color || "#120224",
                    ...canvasFilterStyle
                  }}
                >
                  {/* Simulated Moving Video Beats indicator */}
                  {activeMedia.type === "video" && isPlaying && (
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/20 via-brand-magenta/5 to-indigo-900/30 opacity-70 animate-pulse-slow" />
                  )}

                  <div className="text-center p-4">
                    <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-2">
                      {activeMedia.type === "video" ? <Film className="h-5 w-5 text-brand-purple-light" /> : <ImageIcon className="h-5 w-5 text-brand-purple-light" />}
                    </div>
                    <span className="text-[10px] font-mono tracking-wider font-semibold text-white/50">{activeMedia.name}</span>
                  </div>
                </div>
              )}

              {/* Special Effects Overlay Layer (e.g. VHS scanning lines, Film Grain noise, Light leak gradient) */}
              {activeEffects.includes("eff-vhs") && (
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent bg-[size:100%_4px] pointer-events-none z-10 opacity-75 mix-blend-overlay" />
              )}
              {activeEffects.includes("eff-grain") && (
                <div className="absolute inset-0 bg-neutral-900/10 pointer-events-none z-10 opacity-40 mix-blend-color-dodge bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:4px_4px]" />
              )}
              {activeEffects.includes("eff-leaks") && (
                <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/20 via-transparent to-brand-magenta/30 pointer-events-none z-10 mix-blend-screen animate-pulse" />
              )}
              {activeEffects.includes("eff-sparkles") && (
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/15 via-transparent to-transparent pointer-events-none z-10 mix-blend-overlay" />
              )}

              {/* FRAME BORDER LAYOUT */}
              {activeFrame !== "none" && (
                <div className={`absolute inset-0 z-20 pointer-events-none ${FRAMES.find(f => f.id === activeFrame)?.class}`} />
              )}

              {/* Dynamic Text Layers overlay */}
              {textLayers.map(t => (
                <div 
                  key={t.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTextId(t.id);
                  }}
                  className={`absolute z-30 cursor-pointer p-2.5 rounded-lg border hover:bg-black/20 ${
                    selectedTextId === t.id ? "border-brand-purple ring-2 ring-brand-purple/20 bg-black/40" : "border-transparent"
                  }`}
                  style={{
                    left: `${t.x}%`,
                    top: `${t.y}%`,
                    transform: "translate(-50%, -50%)",
                    fontFamily: FONTS.find(f => f.name === t.font)?.name || "Outfit",
                    color: t.color,
                    fontSize: `${t.fontSize}px`,
                    whiteSpace: "nowrap"
                  }}
                >
                  {t.text}
                </div>
              ))}

              {/* Dynamic Stickers overlay */}
              {stickerLayers.map(st => (
                <div
                  key={st.id}
                  className="absolute z-30 select-none text-3xl"
                  style={{
                    left: `${st.x}%`,
                    top: `${st.y}%`,
                    transform: `translate(-50%, -50%) scale(${st.scale})`
                  }}
                >
                  {st.emoji}
                </div>
              ))}

              {/* Real-time watermark simulation for free users */}
              <div className="absolute bottom-4 right-4 z-20 bg-black/55 backdrop-blur-xs px-2 py-0.5 rounded text-[8px] tracking-wider text-white/50 border border-white/5 select-none">
                Made on <strong className="text-white">ReelVerse</strong>
              </div>
            </div>

          </div>

          {/* LOWER TIMELINE CONTROLS (VN / CAPCUT APP FEEL) */}
          <div className="glass-panel border border-white/5 p-4 rounded-2xl space-y-3 z-10">
            <div className="flex items-center justify-between text-xs">
              
              {/* Timeline Track info */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="h-8.5 w-8.5 rounded-full bg-brand-purple text-white flex items-center justify-center shadow-md shadow-brand-purple/15 hover:scale-103 cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-4.5 w-4.5" /> : <Play className="h-4.5 w-4.5 fill-current ml-0.5" />}
                </button>

                <div className="text-left font-mono text-[10px] text-gray-400">
                  <span className="text-gray-200">0:{(timelineProgress/10).toFixed(0)}</span> / 0:12
                </div>
              </div>

              {/* Beat sync status */}
              <div className="flex items-center gap-1.5 text-brand-purple-light text-[10px] font-bold bg-brand-purple/10 px-3 py-1 rounded-lg">
                <Sparkles className="h-3.5 w-3.5 text-brand-neon animate-bounce" /> Audio Beat Sync Synced (8 drops)
              </div>
            </div>

            {/* Simulated Timeline track bar */}
            <div className="relative h-6 bg-brand-dark-light/50 border border-white/5 rounded-lg overflow-hidden cursor-pointer">
              {/* Beats ticks indicators */}
              <div className="absolute left-[15%] top-0 bottom-0 w-0.5 bg-brand-neon opacity-70" />
              <div className="absolute left-[30%] top-0 bottom-0 w-0.5 bg-brand-neon opacity-70" />
              <div className="absolute left-[48%] top-0 bottom-0 w-0.5 bg-brand-neon opacity-70" />
              <div className="absolute left-[65%] top-0 bottom-0 w-0.5 bg-brand-neon opacity-70" />
              <div className="absolute left-[82%] top-0 bottom-0 w-0.5 bg-brand-neon opacity-70" />

              {/* Timeline progress filled */}
              <div 
                className="h-full bg-gradient-to-r from-brand-purple/35 to-brand-magenta/35 transition-all duration-100"
                style={{ width: `${timelineProgress}%` }}
              />

              {/* Track handle */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-white shadow-md cursor-ew-resize transition-all duration-100"
                style={{ left: `${timelineProgress}%` }}
              />
            </div>
          </div>

        </div>

        {/* COLUMN 3: RIGHT PANEL RESOLUTION & EXPORT CONFIG */}
        <div className="w-full md:w-[280px] border-t md:border-t-0 md:border-l border-white/5 bg-brand-dark p-4 space-y-6 overflow-y-auto text-xs">
          
          {/* Presets Aspect ratio selections */}
          <div className="space-y-3.5">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Canvas Layout Ratio</span>
            <div className="grid grid-cols-2 gap-2 text-xxs">
              {[
                { label: "Instagram Reel (9:16)", value: "9:16" },
                { label: "Instagram Post (4:5)", value: "4:5" },
                { label: "Square Feed (1:1)", value: "1:1" },
                { label: "Landscape Video (16:9)", value: "16:9" }
              ].map(ratio => (
                <button
                  key={ratio.value}
                  onClick={() => setAspectRatio(ratio.value as any)}
                  className={`p-2.5 rounded-lg border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    aspectRatio === ratio.value 
                      ? "bg-brand-purple/10 border-brand-purple text-brand-purple-light"
                      : "bg-white/5 border-white/5 text-gray-400 hover:text-white"
                  }`}
                >
                  <span className="font-bold">{ratio.value}</span>
                  <span className="text-[8px] text-gray-500 mt-1">{ratio.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Audio Track visual state */}
          <div className="space-y-3">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Synced audio track</span>
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Music className="h-4 w-4 text-brand-purple-light" />
                <div className="text-left font-mono">
                  <p className="font-bold text-gray-200">
                    {MUSIC_TRACKS.find(m => m.id === activeTrack)?.title || "Sound Track"}
                  </p>
                  <p className="text-[9px] text-gray-500">
                    {MUSIC_TRACKS.find(m => m.id === activeTrack)?.artist || "Unknown Artist"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Export Formats Settings */}
          <div className="space-y-4">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Export Format Settings</span>

            <div className="grid grid-cols-4 gap-1.5 text-center">
              {["MP4", "PNG", "JPG", "PDF"].map(fmt => (
                <button
                  key={fmt}
                  onClick={() => setExportFormat(fmt as any)}
                  className={`py-1.5 rounded-lg font-bold border transition-all cursor-pointer ${
                    exportFormat === fmt 
                      ? "bg-brand-purple text-white border-brand-purple"
                      : "bg-black border-white/5 text-gray-400"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 font-bold block mb-1">EXPORT RENDER RESOLUTION</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setExportQuality("1080p")}
                  className={`flex-1 py-2 rounded-xl font-bold border transition-all cursor-pointer ${
                    exportQuality === "1080p" 
                      ? "bg-brand-purple/20 border-brand-purple text-brand-purple-light"
                      : "bg-black border-white/5 text-gray-400"
                  }`}
                >
                  HD 1080p
                </button>
                <button
                  onClick={() => setExportQuality("4K")}
                  className={`flex-1 py-2 rounded-xl font-bold border relative transition-all cursor-pointer ${
                    exportQuality === "4K" 
                      ? "bg-brand-purple/20 border-brand-purple text-brand-purple-light"
                      : "bg-black border-white/5 text-gray-400"
                  }`}
                >
                  UHD 4K
                  <span className="px-1 py-0.5 rounded bg-brand-neon text-white text-[7px] font-bold absolute -top-1.5 right-1.5 uppercase shadow-sm">
                    Pro
                  </span>
                </button>
              </div>
            </div>

            <button 
              onClick={triggerExport}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-purple via-brand-magenta to-brand-neon text-white font-bold text-xs shadow-xl shadow-brand-purple/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="h-4.5 w-4.5" /> Start Rendering File
            </button>
          </div>
        </div>

      </div>

      {/* EXPORTING PROGRESS SCREEN MODAL */}
      <AnimatePresence>
        {isExporting && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm glass-panel border border-white/10 rounded-3xl p-8 text-center space-y-6 shadow-2xl"
            >
              <div className="relative h-14 w-14 mx-auto bg-brand-purple/20 rounded-full flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-brand-purple-light animate-spin" />
              </div>

              <div>
                <h3 className="font-extrabold text-base text-gray-100">Rendering ReelVerse Studio Project</h3>
                <p className="text-xxs text-gray-500 mt-1">Applying filters, overlays, stickers, and audio transitions...</p>
              </div>

              <div className="space-y-2">
                {/* Progress bar */}
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="h-full bg-gradient-to-r from-brand-purple via-brand-magenta to-brand-neon transition-all duration-150"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-xxs text-gray-400 font-mono">
                  <span>Export: {exportFormat} ({exportQuality})</span>
                  <span className="font-bold text-brand-purple-light">{exportProgress}%</span>
                </div>
              </div>

              <span className="text-[10px] text-gray-600 block">Please keep this browser tab open during compilation.</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default function EditorPage() {
  return (
    <React.Suspense fallback={
      <div className="min-h-screen bg-[#07040d] text-gray-400 flex items-center justify-center font-bold">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-magenta flex items-center justify-center text-white">
            <Sparkles className="h-5 w-5 animate-spin" />
          </div>
          <span className="text-xs tracking-wider">Loading ReelVerse Editor Studio...</span>
        </div>
      </div>
    }>
      <EditorStudio />
    </React.Suspense>
  );
}
