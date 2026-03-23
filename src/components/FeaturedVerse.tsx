"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Volume2 } from "lucide-react";
import { featuredVerses } from "@/lib/quran-data";

export default function FeaturedVerse() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      nextVerse();
    }, 8000);
    return () => clearInterval(timer);
  }, [current]);

  const nextVerse = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c + 1) % featuredVerses.length);
      setAnimating(false);
    }, 300);
  };

  const prevVerse = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c - 1 + featuredVerses.length) % featuredVerses.length);
      setAnimating(false);
    }, 300);
  };

  const verse = featuredVerses[current];

  return (
    <section id="learn" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section label */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-gold/70 text-sm uppercase tracking-widest font-semibold mb-3">
            <div className="w-8 h-px bg-gold/40" />
            Verse of the Day
            <div className="w-8 h-px bg-gold/40" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-parchment">
            Daily Quranic Wisdom
          </h2>
        </div>

        {/* Verse Card */}
        <div className="relative">
          <div
            className={`glass-card rounded-3xl p-8 md:p-14 text-center transition-all duration-300 ${
              animating ? "opacity-0 scale-95" : "opacity-100 scale-100"
            }`}
          >
            {/* Decorative quotation mark */}
            <div className="text-gold/10 font-display text-[120px] leading-none absolute top-0 left-8 select-none">
              ﴿
            </div>

            {/* Arabic text */}
            <p className="arabic-text text-4xl md:text-5xl text-gold leading-loose mb-8 relative z-10">
              {verse.arabic}
            </p>

            <div className="divider-gold my-6 max-w-xs mx-auto" />

            {/* Translation */}
            <p className="text-parchment/85 text-xl md:text-2xl font-display italic leading-relaxed mb-4">
              "{verse.translation}"
            </p>

            {/* Reference */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20">
              <span className="text-gold text-sm font-semibold">{verse.reference}</span>
            </div>

            {/* Audio button */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button className="flex items-center gap-2 text-parchment/60 hover:text-gold transition-colors text-sm">
                <Volume2 size={16} />
                Listen to Recitation
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prevVerse}
              className="p-3 rounded-full glass-card glass-card-hover text-parchment/60 hover:text-gold"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {featuredVerses.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "w-6 bg-gold" : "w-2 bg-gold/30"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextVerse}
              className="p-3 rounded-full glass-card glass-card-hover text-parchment/60 hover:text-gold"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
