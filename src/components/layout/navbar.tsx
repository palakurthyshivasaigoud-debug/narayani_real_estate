"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const navLinks = [
  { name: "Portfolio", href: "/projects" },
  { name: "Estates", href: "/properties" },
  { name: "Rainbow Resort", href: "/rainbow-resort" },
  { name: "Master Plan", href: "/master-plan" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-on-surface/10 shadow-[0px_20px_40px_rgba(0,0,0,0.5)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-20 flex justify-between items-center h-24">
        <Link href="/" className="font-headline-md text-[20px] md:text-[28px] font-bold text-primary tracking-widest uppercase">
          NARAYANI REAL ESTATES & DEVELOPERS
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-label-caps text-label-caps hover:text-primary transition-all duration-500 ${
                idx === 0 
                  ? "text-primary relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-primary after:rounded-full" 
                  : "text-on-surface/70"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        
        <div className="hidden lg:flex items-center gap-6">
          <button 
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-3 rounded-full text-on-surface hover:text-primary transition-colors hover:bg-surface-container/50 focus:outline-none"
            aria-label="Toggle theme"
          >
            {mounted && theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          <Link href="/contact" className="btn-primary font-label-caps text-label-caps px-8 py-4 uppercase tracking-widest inline-block">
            Book a Visit
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="lg:hidden text-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-surface-container-lowest shadow-xl border-t border-on-surface/10 lg:hidden flex flex-col pb-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-6 py-4 border-b border-on-surface/5 text-on-surface/70 font-label-caps text-label-caps hover:bg-surface-container hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="p-6 space-y-4">
            <button 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex items-center gap-3 w-full px-6 py-4 border border-on-surface/10 rounded-lg text-on-surface hover:text-primary hover:border-primary transition-colors font-label-caps text-label-caps uppercase tracking-widest"
            >
              {mounted && theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              {mounted && theme === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
            <Link 
              href="/contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary w-full text-center font-label-caps text-label-caps px-8 py-4 uppercase tracking-widest block"
            >
              Book a Visit
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
