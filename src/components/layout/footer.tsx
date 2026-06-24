import Link from "next/link";
import { Share2, Camera, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full pt-32 pb-10 bg-surface-container-lowest border-t border-on-surface/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h2 className="font-headline-md text-[24px] text-primary mb-6">NARAYANI REAL ESTATES & DEVELOPERS</h2>
          <p className="text-on-surface-variant font-body-md pr-12">Architectural excellence and generational wealth building since 2011.</p>
        </div>
        <div>
          <h4 className="font-label-caps text-label-caps text-primary mb-8">NAVIGATION</h4>
          <ul className="space-y-4">
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="/projects">Portfolio</Link></li>
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="/properties">Estates</Link></li>
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="/rainbow-resort">Rainbow Resort</Link></li>
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="/master-plan">Master Plan</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-caps text-label-caps text-primary mb-8">RESOURCES</h4>
          <ul className="space-y-4">
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="/about">Our Heritage</Link></li>
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="/contact">Contact</Link></li>
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Privacy</Link></li>
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Terms</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-caps text-label-caps text-primary mb-8">SOCIAL</h4>
          <div className="flex gap-6">
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><Globe size={24} /></a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><Share2 size={24} /></a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><Camera size={24} /></a>
          </div>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-6 md:px-20 mt-20 pt-10 border-t border-on-surface/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-on-surface/40 font-label-caps text-[10px]">&copy; {new Date().getFullYear()} Narayani Real Estates. All rights reserved.</p>
        <p className="text-on-surface/40 font-label-caps text-[10px] uppercase tracking-widest">Designed for Excellence</p>
      </div>
    </footer>
  );
}
