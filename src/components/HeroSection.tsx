"use client";

import { useState, useEffect } from "react";
import { Search, Play, ChevronDown, Sparkles } from "lucide-react";

interface HeroSectionProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const HERO_AYAH = {
  arabic: "وَنَزَّلْنَا عَلَيْكَ الْكِتَابَ تِبْيَانًا لِّكُلِّ شَيْءٍ",
  translation: "And We have sent down to you the Book as clarification for all things.",
  reference: "Surah An-Nahl (16:89)",
};

export default function HeroSection({ searchQuery, setSearchQuery }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 overflow-hidden">
      {/* Geometric decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Star-like grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(196,152,0,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(196,152,0,1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Central radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-radial from-gold/8 via-gold/3 to-transparent" />
        {/* Decorative circles */}
        <div className="absolute top-1/4 right-1/4 w-2 h-2 rounded-full bg-gold/40 animate-pulse" />
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 rounded-full bg-emerald/40 animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/3 left-1/4 w-1 h-1 rounded-full bg-gold/60" />
      </div>

      <div className={`text-center max-w-5xl mx-auto z-10 transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/25 mb-8 animate-fade-in">
          <Sparkles size={14} className="text-gold" />
          <span className="text-gold text-xs font-semibold tracking-wider uppercase">
            The Noble Quran — 114 Surahs
          </span>
          <Sparkles size={14} className="text-gold" />
        </div>

        {/* Main Heading */}
        <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-6">
          <span className="text-parchment">Read. Listen.</span>
          <br />
          <span className="text-gradient-gold">Understand.</span>
        </h1>

        <p className="text-parchment/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Explore the Noble Quran in 50+ languages with AI-powered study tools,
          beautiful recitations, and rich scholarly commentary.
        </p>

        {/* Featured Arabic Verse */}
        <div className="mb-10 glass-card rounded-2xl p-6 md:p-8 max-w-2xl mx-auto animate-scale-in">
          <p className="arabic-text text-3xl md:text-4xl text-gold mb-4 leading-loose">
            {HERO_AYAH.arabic}
          </p>
          <p className="text-parchment/80 text-base italic mb-2">
            "{HERO_AYAH.translation}"
          </p>
          <p className="text-gold/60 text-sm font-medium">{HERO_AYAH.reference}</p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mb-8">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50"
              size={20}
            />
            <input
              type="text"
              placeholder="Search Surahs, verses, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field w-full pl-12 pr-32 py-4 rounded-2xl text-base"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 btn-gold rounded-xl px-5 py-2.5 text-sm">
              Search
            </button>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#surahs" className="btn-gold rounded-2xl px-8 py-4 text-base font-semibold inline-flex items-center gap-2 shadow-gold">
            <span>Browse All Surahs</span>
            <ChevronDown size={18} />
          </a>
          <button className="glass-card glass-card-hover rounded-2xl px-8 py-4 text-base font-medium text-parchment/80 inline-flex items-center gap-2">
            <Play size={16} className="text-gold fill-gold" />
            <span>Listen to Recitation</span>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-bounce">
        <span className="text-xs text-parchment/60 tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} className="text-gold" />
      </div>
    </section>
  );
}
