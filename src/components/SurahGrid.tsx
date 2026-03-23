"use client";

import { useState, useMemo } from "react";
import { BookOpen, MapPin, Hash } from "lucide-react";
import { surahs } from "@/lib/quran-data";

interface SurahGridProps {
  searchQuery: string;
}

export default function SurahGrid({ searchQuery }: SurahGridProps) {
  const [filter, setFilter] = useState<"all" | "makkah" | "madinah">("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    return surahs.filter((s) => {
      const matchesFilter = filter === "all" || s.revelationPlace === filter;
      const matchesSearch =
        !searchQuery ||
        s.transliteration.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.name.includes(searchQuery) ||
        String(s.id).includes(searchQuery);
      return matchesFilter && matchesSearch;
    });
  }, [searchQuery, filter]);

  return (
    <section id="surahs" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-gold/70 text-sm uppercase tracking-widest font-semibold mb-3">
              <div className="w-8 h-px bg-gold/40" />
              Complete Collection
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-parchment">
              All Surahs
            </h2>
            <p className="text-parchment/50 mt-2">
              {filtered.length} surahs · Click to start reading
            </p>
          </div>

          {/* Filters */}
          <div className="flex gap-2 flex-wrap">
            {(["all", "makkah", "madinah"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-xl text-sm font-medium capitalize transition-all duration-200 ${
                  filter === f
                    ? "bg-gold text-ink shadow-gold"
                    : "glass-card text-parchment/70 hover:text-parchment hover:border-gold/30"
                }`}
              >
                {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Surah Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((surah, index) => (
            <a
              key={surah.id}
              href={`/surah/${surah.slug}`}
              className="surah-card rounded-2xl p-5 group cursor-pointer"
              style={{ animationDelay: `${index * 0.02}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                {/* Number badge */}
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold font-bold text-sm group-hover:bg-gold/20 transition-colors">
                  {surah.id}
                </div>

                {/* Verse count & revelation */}
                <div className="text-right">
                  <div className="verse-badge mb-1">{surah.versesCount} verses</div>
                  <div className={`text-xs font-medium ${
                    surah.revelationPlace === "makkah" ? "text-gold/60" : "text-emerald/60"
                  }`}>
                    {surah.revelationPlace.charAt(0).toUpperCase() + surah.revelationPlace.slice(1)}
                  </div>
                </div>
              </div>

              {/* Arabic name */}
              <p className="arabic-text text-2xl text-gold leading-tight mb-1 text-right">
                {surah.name}
              </p>

              {/* Transliteration & translation */}
              <div>
                <p className="font-semibold text-parchment/90 text-sm">
                  {surah.transliteration}
                </p>
                <p className="text-parchment/50 text-xs mt-0.5">
                  {surah.translation}
                </p>
              </div>

              {/* Hover indicator */}
              <div className="mt-4 flex items-center gap-1.5 text-gold/0 group-hover:text-gold/70 transition-colors text-xs">
                <BookOpen size={12} />
                <span>Read Surah</span>
              </div>
            </a>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-parchment/40">
            <BookOpen size={40} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">No surahs found for "{searchQuery}"</p>
          </div>
        )}
      </div>
    </section>
  );
}
