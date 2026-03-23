import type { Metadata } from "next";
import { surahs } from "@/lib/quran-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, Volume2, Share2 } from "lucide-react";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const surah = surahs.find((s) => s.slug === params.slug);
  if (!surah) return { title: "Surah Not Found" };
  return {
    title: `Surah ${surah.transliteration} (${surah.id}) — NurulQuran`,
    description: `Read Surah ${surah.transliteration} (${surah.translation}) with ${surah.versesCount} verses. Revealed in ${surah.revelationPlace}.`,
    openGraph: {
      title: `Surah ${surah.transliteration} — NurulQuran`,
      description: `${surah.translation} · ${surah.versesCount} verses · ${surah.revelationPlace}`,
    },
  };
}

export async function generateStaticParams() {
  return surahs.map((s) => ({ slug: s.slug }));
}

export default function SurahPage({ params }: Props) {
  const surah = surahs.find((s) => s.slug === params.slug);
  if (!surah) notFound();

  const prevSurah = surahs.find((s) => s.id === surah.id - 1);
  const nextSurah = surahs.find((s) => s.id === surah.id + 1);

  return (
    <div className="min-h-screen bg-ink">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gold/4 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-8">
        {/* Back navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-parchment/50 hover:text-gold transition-colors mb-8 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm">Back to all Surahs</span>
        </Link>

        {/* Surah Header */}
        <div className="glass-card rounded-3xl p-8 md:p-12 text-center mb-8">
          {/* Surah number */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6">
            <span className="text-gold/70 text-xs font-semibold uppercase tracking-widest">
              Surah {surah.id}
            </span>
            <span className="w-px h-3 bg-gold/30" />
            <span className={`text-xs font-medium ${
              surah.revelationPlace === "makkah" ? "text-gold/60" : "text-emerald/60"
            }`}>
              {surah.revelationPlace.charAt(0).toUpperCase() + surah.revelationPlace.slice(1)}
            </span>
          </div>

          {/* Arabic name */}
          <h1 className="arabic-text text-6xl md:text-7xl text-gold mb-4">
            {surah.name}
          </h1>

          <h2 className="font-display text-2xl md:text-3xl text-parchment mb-2">
            {surah.transliteration}
          </h2>
          <p className="text-parchment/55 text-lg mb-6">{surah.translation}</p>

          <div className="flex items-center justify-center gap-4 text-parchment/40 text-sm">
            <span>{surah.versesCount} Verses</span>
            <span className="w-1 h-1 rounded-full bg-parchment/30" />
            <span>Surah {surah.id} of 114</span>
          </div>

          {/* Bismillah */}
          {surah.id !== 1 && surah.id !== 9 && (
            <div className="mt-8 pt-8 border-t border-gold/10">
              <p className="arabic-text text-3xl text-gold/80">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <p className="text-parchment/50 text-sm mt-2 italic">
                In the name of Allah, the Entirely Merciful, the Especially Merciful.
              </p>
            </div>
          )}
        </div>

        {/* Placeholder for verses — would be loaded from Quran API */}
        <div className="space-y-4 mb-10">
          <div className="glass-card rounded-2xl p-6 text-center text-parchment/40">
            <BookOpen size={32} className="mx-auto mb-3 opacity-30" />
            <p className="text-base mb-2">
              Full verse-by-verse content would be loaded here from the Quran API
            </p>
            <p className="text-sm opacity-70">
              Connect to{" "}
              <a
                href="https://api.qurancdn.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                api.qurancdn.com
              </a>{" "}
              or{" "}
              <a
                href="https://alquran.cloud/api"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                alquran.cloud/api
              </a>{" "}
              for verse data.
            </p>
          </div>
        </div>

        {/* Navigation between Surahs */}
        <div className="flex items-center justify-between gap-4">
          {prevSurah ? (
            <Link
              href={`/surah/${prevSurah.slug}`}
              className="glass-card glass-card-hover rounded-2xl px-5 py-4 flex items-center gap-3 max-w-xs group"
            >
              <ArrowLeft size={16} className="text-gold group-hover:-translate-x-1 transition-transform flex-shrink-0" />
              <div>
                <div className="text-parchment/40 text-xs mb-0.5">Previous</div>
                <div className="text-parchment/80 text-sm font-medium">{prevSurah.transliteration}</div>
              </div>
            </Link>
          ) : <div />}

          {nextSurah && (
            <Link
              href={`/surah/${nextSurah.slug}`}
              className="glass-card glass-card-hover rounded-2xl px-5 py-4 flex items-center gap-3 max-w-xs text-right group ml-auto"
            >
              <div>
                <div className="text-parchment/40 text-xs mb-0.5">Next</div>
                <div className="text-parchment/80 text-sm font-medium">{nextSurah.transliteration}</div>
              </div>
              <ArrowLeft size={16} className="text-gold rotate-180 group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
