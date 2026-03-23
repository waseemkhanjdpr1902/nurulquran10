"use client";

import { BookOpen, Github, Twitter, Heart } from "lucide-react";

const footerLinks = {
  Navigate: [
    { label: "Home", href: "/" },
    { label: "All Surahs", href: "#surahs" },
    { label: "AI Guide", href: "#ai-assistant" },
    { label: "Donate", href: "#donate" },
    { label: "About Us", href: "/about" },
  ],
  Resources: [
    { label: "Quran Radio", href: "/radio" },
    { label: "Tafsir Library", href: "/tafsir" },
    { label: "Reciters", href: "/reciters" },
    { label: "Word by Word", href: "/wbw" },
    { label: "API for Developers", href: "/api-docs" },
  ],
  Popular: [
    { label: "Surah Al-Fatiha", href: "/surah/al-fatihah" },
    { label: "Ayatul Kursi", href: "/surah/al-baqarah#255" },
    { label: "Surah Yasin", href: "/surah/ya-sin" },
    { label: "Surah Al-Mulk", href: "/surah/al-mulk" },
    { label: "Surah Ar-Rahman", href: "/surah/ar-rahman" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-gold/10 pt-16 pb-8 px-4 mt-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-300 flex items-center justify-center shadow-gold">
                <BookOpen className="w-5 h-5 text-ink" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display font-bold text-parchment text-lg leading-none">NurulQuran</div>
                <div className="text-gold/50 text-xs tracking-widest">نور القرآن</div>
              </div>
            </div>
            <p className="text-parchment/50 text-sm leading-relaxed mb-6">
              Read, listen, and reflect on the Noble Quran in 50+ languages. Powered
              by AI to deepen your understanding and connection with Allah's word.
            </p>
            <p className="text-parchment/30 text-xs italic">
              "Indeed, it is We who sent down the Quran and indeed, We will be its guardian."
              <br />
              <span className="text-gold/50 not-italic">— Al-Hijr 15:9</span>
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: Twitter, href: "https://twitter.com" },
                { icon: Github, href: "https://github.com" },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-parchment/50 hover:text-gold transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-parchment/80 text-sm uppercase tracking-wider mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-parchment/45 hover:text-gold text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider-gold mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-parchment/35 text-xs">
          <p>© 2026 NurulQuran. Built with <Heart size={10} className="inline text-gold fill-gold/50" /> for the Ummah.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="/sitemap.xml" className="hover:text-gold transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
