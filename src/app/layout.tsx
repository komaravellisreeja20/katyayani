import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReelVerse | AI-Powered Content Creation Suite for Instagram Creators",
  description: "Create premium Reels, Stories, Posts, Carousels, and SCRL-style Photo Collages with AI-powered tools, beat sync, cinematic filters, and trending audio.",
  keywords: [
    "Instagram Reels Creator",
    "SCRL Collage",
    "AI Reel Generator",
    "Beat Sync Templates",
    "Instagram Carousel Editor",
    "Social Media Design",
    "Content Creator SaaS",
    "Canva for Reels"
  ],
  authors: [{ name: "ReelVerse Team" }],
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark" suppressHydrationWarning>
      <body 
        className="min-h-full flex flex-col bg-brand-bg text-gray-100 selection:bg-brand-purple/40 selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
