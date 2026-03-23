"use client";

import { stats } from "@/lib/quran-data";

export default function StatsBar() {
  return (
    <section className="py-8 border-y border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className="font-display font-bold text-3xl md:text-4xl text-gradient-gold mb-1 group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-parchment/50 text-sm uppercase tracking-widest font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
