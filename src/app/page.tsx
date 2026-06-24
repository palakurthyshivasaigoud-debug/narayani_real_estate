"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {

  useEffect(() => {
    // Micro-interactions and entry animations
    const observerOptions = { threshold: 0.1 };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100');
                entry.target.classList.remove('translate-y-10', 'translate-x-10', '-translate-x-10', 'opacity-0');
                (entry.target as HTMLElement).style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos="fade-up"], [data-aos="fade-right"], [data-aos="fade-left"]').forEach(el => {
        el.classList.add('opacity-0');
        if (el.getAttribute('data-aos') === 'fade-up') el.classList.add('translate-y-10');
        if (el.getAttribute('data-aos') === 'fade-right') el.classList.add('-translate-x-10');
        if (el.getAttribute('data-aos') === 'fade-left') el.classList.add('translate-x-10');
        observer.observe(el);
    });
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            alt="Aerial cinematic drone shot" 
            className="object-cover" 
            src="/images/hero_resort_aerial.png"
            fill
            priority
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-20 w-full">
          <div className="max-w-4xl mt-20">
            <span className="font-label-caps text-label-caps text-primary mb-6 block uppercase tracking-[0.2em]" data-aos="fade-up">
              Crafting Legacies, One Acre at a Time
            </span>
            <h1 className="font-display-lg text-[50px] md:text-[80px] mb-8 text-white drop-shadow-lg" data-aos="fade-up" style={{ transitionDelay: '100ms', lineHeight: '1.1' }}>
              Narayani <br/><span className="italic font-light">Real Estates & Developers</span>
            </h1>
            <p className="font-body-md text-body-md text-white/90 mb-12 max-w-lg drop-shadow-md" data-aos="fade-up" style={{ transitionDelay: '200ms' }}>
              At Narayani Real Estates & Developers, we build more than structures; we curate generational wealth and architectural excellence integrated within nature's finest canvases.
            </p>
            <div className="flex flex-col sm:flex-row gap-6" data-aos="fade-up" style={{ transitionDelay: '300ms' }}>
              <Link href="/projects" className="btn-primary px-10 py-4 font-label-caps text-label-caps uppercase tracking-widest text-center bg-transparent">Explore The Collection</Link>
              <Link href="/about" className="btn-secondary px-10 py-4 font-label-caps text-label-caps uppercase tracking-widest backdrop-blur-sm text-center bg-transparent">Our Heritage</Link>
            </div>
          </div>
        </div>
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50">
          <span className="font-label-caps text-[10px] tracking-[0.3em] uppercase text-white">Scroll</span>
          <div className="w-[1px] h-12 bg-primary animate-bounce"></div>
        </div>
      </section>

      {/* Brand Vision Section */}
      <section className="py-32 bg-background overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative group" data-aos="fade-right">
            <div className="absolute -inset-4 border border-primary/20 transition-all duration-700 group-hover:inset-0"></div>
            <div className="relative w-full aspect-[4/5] z-10 bg-surface-container-low">
              <Image 
                alt="A macro architectural detail of a luxury estate" 
                className="object-cover" 
                src="/images/luxury_estate_macro.png"
                fill
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass-panel p-8 z-20 max-w-xs hidden md:block">
              <p className="font-headline-md text-headline-md text-primary mb-2 italic">2011</p>
              <p className="font-label-caps text-label-caps text-on-surface/60">ESTABLISHED FOUNDATION</p>
            </div>
          </div>
          <div className="pl-0 md:pl-20 mt-12 md:mt-0" data-aos="fade-left">
            <h2 className="font-headline-md text-headline-md mb-8 leading-tight text-on-surface">
              The Vision:<br/>
              <span className="text-primary italic">Honoring the Soil, Building for Eternity</span>
            </h2>
            <div className="space-y-6 text-on-surface-variant font-body-lg text-body-lg">
              <p>We believe that land is a living legacy. Every project by Narayani Real Estates & Developers is a dialogue between human ambition and terrestrial beauty.</p>
              <p>Our commitment to sustainable luxury ensures that while we reach for modern heights, our roots remain firmly planted in the traditions of architectural integrity and environmental stewardship.</p>
            </div>
            <div className="mt-12 pt-12 border-t border-on-surface/10 flex items-center gap-8">
              <div>
                <p className="font-headline-md text-headline-md text-primary">250+</p>
                <p className="font-label-caps text-label-caps mt-2 text-on-surface">Acres Developed</p>
              </div>
              <div className="w-[1px] h-12 bg-on-surface/10"></div>
              <div>
                <p className="font-headline-md text-headline-md text-primary">15</p>
                <p className="font-label-caps text-label-caps mt-2 text-on-surface">Signature Estates</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project: Rainbow Family Resort */}
      <section className="py-32 bg-surface-container-lowest relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-20">
          <div className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <span className="font-label-caps text-label-caps text-primary mb-4 block">FLAGSHIP EXPERIENCE</span>
              <h2 className="font-display-lg text-[32px] md:text-[50px] leading-tight text-on-surface">Rainbow Family Resort</h2>
            </div>
            <Link href="/rainbow-resort" className="btn-primary px-8 py-3 font-label-caps text-label-caps mb-2 whitespace-nowrap bg-transparent">PRIVATE VIEWING</Link>
          </div>
          <Link href="/rainbow-resort" className="block relative group cursor-pointer overflow-hidden mb-12">
            <div className="w-full h-[50vh] md:h-[70vh] relative bg-surface-container-low flex flex-col md:flex-row">
              <video autoPlay loop muted playsInline className="w-full md:w-1/2 h-full object-cover">
                 <source src="/videos/resort-1.mp4" type="video/mp4" />
              </video>
              <video autoPlay loop muted playsInline className="w-full md:w-1/2 h-full object-cover hidden md:block">
                 <source src="/videos/resort-2.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 flex flex-col md:flex-row justify-between items-end gap-6">
              <div className="max-w-xl">
                <h3 className="font-headline-md text-[24px] md:text-headline-md mb-4 text-white">Nature-Integrated Luxury</h3>
                <p className="text-white/80 font-body-md">A sanctuary where village serenity meets world-class hospitality. Designed for generational gatherings and soul-deep restoration.</p>
              </div>
              <div className="flex gap-4">
                <div className="glass-panel p-4 md:p-6 flex flex-col items-center min-w-[100px] md:min-w-[120px]">
                  <span className="font-headline-md text-primary mb-2">🌿</span>
                  <span className="font-label-caps text-[10px] text-center text-white">ORGANIC FARM</span>
                </div>
                <div className="glass-panel p-4 md:p-6 flex flex-col items-center min-w-[100px] md:min-w-[120px]">
                  <span className="font-headline-md text-primary mb-2">🏊‍♂️</span>
                  <span className="font-label-caps text-[10px] text-center text-white">INFINITY CLUB</span>
                </div>
              </div>
            </div>
          </Link>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel p-8 md:p-10 bento-item">
              <h4 className="font-title-lg text-title-lg text-primary mb-4">Family Functions</h4>
              <p className="text-on-surface-variant font-body-md">Bespoke event spaces tailored for traditional celebrations and modern milestones.</p>
            </div>
            <div className="glass-panel p-8 md:p-10 bento-item">
              <h4 className="font-title-lg text-title-lg text-primary mb-4">Village Serenity</h4>
              <p className="text-on-surface-variant font-body-md">Immersive rural experiences that honor the soil and local artisan traditions.</p>
            </div>
            <div className="glass-panel p-8 md:p-10 bento-item">
              <h4 className="font-title-lg text-title-lg text-primary mb-4">Legacy Suites</h4>
              <p className="text-on-surface-variant font-body-md">Architectural masterpieces offering panoramic vistas and unparalleled privacy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Foundation Pillars */}
      <section className="py-32 bg-background">
        <div className="max-w-[1440px] mx-auto px-6 md:px-20 text-center">
          <span className="font-label-caps text-label-caps text-primary mb-4 block">THE NARAYANI PROMISE</span>
          <h2 className="font-headline-md text-[32px] md:text-headline-md mb-20 text-on-surface">Foundation Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="flex flex-col items-center" data-aos="fade-up">
              <div className="w-20 h-20 rounded-full border border-primary/30 flex items-center justify-center mb-8 hover:bg-primary/5 transition-colors group">
                <span className="text-primary text-4xl group-hover:scale-110 transition-transform">🏛️</span>
              </div>
              <h3 className="font-title-lg text-title-lg mb-4 text-on-surface">Heritage</h3>
              <p className="text-on-surface-variant leading-relaxed">Drawing wisdom from our ancestors while building for future generations. Every brick tells a story of longevity.</p>
            </div>
            <div className="flex flex-col items-center" data-aos="fade-up" style={{ transitionDelay: '100ms' }}>
              <div className="w-20 h-20 rounded-full border border-primary/30 flex items-center justify-center mb-8 hover:bg-primary/5 transition-colors group">
                <span className="text-primary text-4xl group-hover:scale-110 transition-transform">🛡️</span>
              </div>
              <h3 className="font-title-lg text-title-lg mb-4 text-on-surface">Trust</h3>
              <p className="text-on-surface-variant leading-relaxed">Transparent dealings and uncompromising quality. Our reputation is our most valuable piece of real estate.</p>
            </div>
            <div className="flex flex-col items-center" data-aos="fade-up" style={{ transitionDelay: '200ms' }}>
              <div className="w-20 h-20 rounded-full border border-primary/30 flex items-center justify-center mb-8 hover:bg-primary/5 transition-colors group">
                <span className="text-primary text-4xl group-hover:scale-110 transition-transform">🏗️</span>
              </div>
              <h3 className="font-title-lg text-title-lg mb-4 text-on-surface">Innovation</h3>
              <p className="text-on-surface-variant leading-relaxed">Integrating smart-home technology with sustainable architectural practices for a future-ready living experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Contact CTA */}
      <section className="py-32 bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto px-6 md:px-20">
          <div className="glass-panel p-10 md:p-24 relative overflow-hidden flex flex-col items-center text-center rounded-sm">
            <div className="relative z-10 max-w-2xl w-full">
              <h2 className="font-display-lg text-[32px] md:text-display-lg mb-8 text-on-surface">Begin Your Legacy</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">Register for exclusive first access to our upcoming developments and private estate listings.</p>
              <form className="flex flex-col md:flex-row gap-4 w-full" onSubmit={(e) => e.preventDefault()}>
                <input className="flex-grow bg-transparent border-b border-on-surface/20 focus:border-primary focus:ring-0 px-4 py-4 text-on-surface font-body-md transition-colors outline-none" placeholder="Enter your email address" type="email"/>
                <button className="btn-primary px-12 py-4 font-label-caps text-label-caps uppercase tracking-widest bg-primary text-background hover:bg-transparent hover:text-primary" type="submit">Inquire</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
