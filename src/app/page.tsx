"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Globe, ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Hls from "hls.js";

function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const src = "https://stream.mux.com/kimF2ha9zLrX64H00UgLGPflCzNtl1T0215MlAmeOztv8.m3u8";

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    } else if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => {
        hls.destroy();
      };
    }
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover opacity-100"
      />
    </div>
  );
}

function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="relative z-20 px-6 py-6 w-full"
    >
      <div className="liquid-glass rounded-full px-6 py-3 flex items-center justify-between max-w-5xl mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <Globe className="w-6 h-6 text-white" />
            <span className="text-white font-semibold text-lg">Asme</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-white/80 text-sm font-medium">
            <Link href="/dashboard" className="hover:text-white transition-colors duration-300">
              Templates
            </Link>
            <Link href="/editor" className="hover:text-white transition-colors duration-300">
              Creator Studio
            </Link>
            <a href="#about" className="hover:text-white transition-colors duration-300">
              About
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-white hover:text-white/80 transition-colors text-sm font-medium cursor-pointer">
            Sign Up
          </Link>
          <Link href="/dashboard" className="liquid-glass rounded-full px-6 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity cursor-pointer">
            Login
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}

function Hero() {
  const [ctaState, setCtaState] = useState<"button" | "form" | "submitted">("button");
  const [email, setEmail] = useState("");
  const [placeholderText, setPlaceholderText] = useState("");

  useEffect(() => {
    if (ctaState === "button") {
      setPlaceholderText("");
      setEmail("");
      return;
    }

    const targetText = ctaState === "form" 
      ? "Enter Your Email Here For Early Access" 
      : "You Will Receive Notifications By Email";

    setPlaceholderText("");
    let index = 0;

    const timer = setInterval(() => {
      if (index < targetText.length) {
        setPlaceholderText((prev) => prev + targetText.charAt(index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 60);

    return () => clearInterval(timer);
  }, [ctaState]);

  useEffect(() => {
    if (ctaState === "submitted") {
      const resetTimer = setTimeout(() => {
        setCtaState("button");
      }, 4000);
      return () => clearTimeout(resetTimer);
    }
  }, [ctaState]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setCtaState("submitted");
    }
  };

  return (
    <section className="relative flex-1 flex flex-col items-center justify-center px-6">
      <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center justify-center w-full gap-12">
        
        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-white/80 text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase mb-4"
        >
          BUILD A NO-CODE AI APP IN MINUTES
        </motion.p>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          className="text-4xl md:text-[64px] font-medium tracking-[-0.01em] leading-[1.1] mb-6 bg-gradient-to-b from-white via-white/95 to-white/70 bg-clip-text text-transparent max-w-4xl"
        >
          A new way to think and create <br className="hidden md:block" /> with computers
        </motion.h1>

        {/* CTA Area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="min-h-[50px] mt-2 flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            {ctaState === "button" ? (
              <motion.div 
                key="button-container"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-4 flex-wrap justify-center"
              >
                <button
                  onClick={() => setCtaState("form")}
                  className="px-10 py-3 text-[14px] font-medium border border-white/10 rounded-full hover:border-white/30 hover:bg-white/[0.02] transition-all duration-300 text-white/90 backdrop-blur-sm cursor-pointer"
                >
                  Get early access
                </button>
                <Link href="/dashboard">
                  <span className="liquid-glass rounded-full px-10 py-3 text-[14px] font-medium text-white hover:opacity-90 transition-all cursor-pointer flex items-center gap-1.5 border-none">
                    Open Studio
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit}
                className="flex items-center gap-2 pl-5 pr-1.5 py-1.5 text-[14px] font-medium border border-white/20 rounded-full bg-white/[0.02] backdrop-blur-sm w-full min-w-[320px] max-w-[320px] focus-within:border-white/40 transition-colors duration-300"
              >
                <input
                  type="email"
                  required
                  disabled={ctaState === "submitted"}
                  value={ctaState === "submitted" ? "" : email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={placeholderText}
                  autoFocus
                  className="bg-transparent border-none outline-none text-white text-xs w-full placeholder-white/45"
                />
                <button
                  type="submit"
                  disabled={ctaState === "submitted"}
                  className="flex items-center justify-center h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {ctaState === "submitted" ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <ArrowRight className="h-4 w-4 text-white" />
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Play Video Demo Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <button className="text-white/80 hover:text-white/40 transition-colors duration-300 text-[13px] font-medium tracking-wide cursor-pointer">
            Play Video Demo
          </button>
        </motion.div>

      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main className="relative bg-black h-screen w-screen flex flex-col overflow-hidden selection:bg-white selection:text-black shrink-0">
      <BackgroundVideo />
      <Navbar />
      <Hero />
    </main>
  );
}
