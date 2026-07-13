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
  openGraph: {
    title: "ReelVerse | AI-Powered Content Creation Suite for Instagram Creators",
    description: "Create premium Reels, Stories, Posts, Carousels, and SCRL-style Photo Collages with AI-powered tools, beat sync, and trending audio.",
    url: "https://reelverse.app",
    siteName: "ReelVerse",
    images: [
      {
        url: "https://reelverse.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ReelVerse AI Studio Interface Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReelVerse | AI-Powered Content Creation Suite for Instagram Creators",
    description: "Create premium Reels, Stories, Posts, Carousels, and SCRL-style Photo Collages with AI-powered tools, beat sync, and trending audio.",
    images: ["https://reelverse.app/og-image.jpg"],
    creator: "@reelverse",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "ReelVerse",
    "url": "https://reelverse.app",
    "description": "Create premium Reels, Stories, Posts, Carousels, and SCRL-style Photo Collages with AI-powered tools, beat sync, and trending audio.",
    "applicationCategory": "MultimediaApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0.00",
      "priceCurrency": "USD"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "ratingCount": "1240"
    }
  };

  return (
    <html lang="en" className="h-full antialiased dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body 
        className="min-h-full flex flex-col bg-brand-bg text-gray-100 selection:bg-brand-purple/40 selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
