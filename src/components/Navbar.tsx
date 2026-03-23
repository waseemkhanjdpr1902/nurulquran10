"use client";

import { useState, useEffect } from "react";
import { Menu, X, Search, BookOpen, Mic, Moon, Sun } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#surahs", label: "Surahs" },
    { href: "#learn", label: "Learn" },
    { href: "#ai-assistant", label: "AI Guide" },
    { href: "#donate", label: "Donate" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/95 backdrop-blur-xl border-b border-gold/10 shadow-dark"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-500 to-gold-300 flex items-center justify-center shadow-gold group-hover:shadow-gold-lg transition-all duration-300">
              <BookOpen className="w-5 h-5 text-ink" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-display font-bold text-lg text-parchment leading-none">
                NurulQuran
              </div>
              <div className="text-[10px] text-gold/60 leading-none tracking-widest uppercase">
                نور القرآن
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link text-sm font-medium">
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button className="btn-ghost rounded-xl px-4 py-2 text-sm font-medium">
              Sign In
            </button>
            <button className="btn-gold rounded-xl px-5 py-2 text-sm">
              Start Reading
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-parchment/80 hover:text-parchment hover:bg-white/5 transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-ink/98 backdrop-blur-xl border-t border-gold/10">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-parchment/80 hover:text-gold font-medium py-2 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <button className="btn-ghost rounded-xl px-4 py-3 text-sm font-medium w-full">
                Sign In
              </button>
              <button className="btn-gold rounded-xl px-4 py-3 text-sm w-full">
                Start Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
