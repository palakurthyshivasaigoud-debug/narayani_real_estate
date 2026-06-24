"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, CheckCircle, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function RainbowResortPage() {
  return (
    <div className="pt-24 pb-0">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-end justify-center overflow-hidden pb-16">
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 pointer-events-none" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          poster="/images/rainbow-resort/resort-1.png"
        >
          <source src="/videos/resort-1.mp4" type="video/mp4" />
        </video>
        <motion.div 
          animate={{ 
            y: [50, 50, -40],
            scale: [1, 1, 1.2],
            opacity: [0, 1, 1]
          }}
          transition={{ 
            duration: 10, 
            times: [0, 0.1, 0.8, 1], 
            ease: "easeInOut",
            repeat: Infinity
          }}
          className="container relative z-20 px-4 text-center"
        >
          <div className="inline-block bg-accent text-primary px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-6 shadow-lg">
            Featured Premium Project
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">Rainbow Family Resort</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto flex items-center justify-center gap-2 drop-shadow-md">
            <MapPin size={20} /> Warangal Highway, Telangana
          </p>
        </motion.div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">A Slice of Paradise</h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Rainbow Family Resort is an exclusive gated community offering premium resort plots and villas. Spread across 50 acres of lush green landscapes, it is designed to be your perfect weekend retreat or your forever luxury home.
                </p>
                <p>
                  With world-class amenities, state-of-the-art infrastructure, and HMDA approved layouts, Rainbow Family Resort presents a golden opportunity for investment and a lifestyle upgrade.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="border-l-4 border-accent pl-4">
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide">Acres Project</div>
                </div>
                <div className="border-l-4 border-accent pl-4">
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide">Clear Title</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 h-full">
              <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-lg w-full">
                <Image src="/images/rainbow-resort/resort-1.png" alt="Resort overview" fill className="object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-4 h-48 md:h-64">
                <div className="relative rounded-xl overflow-hidden shadow-lg">
                  <Image src="/images/rainbow-resort/resort-2.png" alt="Resort amenity" fill className="object-cover" />
                </div>
                <div className="relative rounded-xl overflow-hidden shadow-lg">
                  <Image src="/images/rainbow-resort/resort-3.png" alt="Resort villa" fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Tour */}
      <section className="py-20 bg-surface-container-lowest">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">Immersive Experience</h2>
            <p className="text-lg text-on-surface-variant">Take a visual journey through our luxurious landscapes and signature architecture.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-black aspect-video group">
              <video src="/videos/resort-1.mp4" controls className="w-full h-full object-cover rounded-2xl" />
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-black aspect-video group">
              <video src="/videos/resort-2.mp4" controls className="w-full h-full object-cover rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">World-Class Amenities</h2>
            <p className="text-lg text-white/80">Everything you need for a luxurious lifestyle is right here within the resort.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Grand Entrance Arch with 24/7 Security",
              "Premium Club House & Swimming Pool",
              "Fully Equipped Gymnasium",
              "Children's Play Area & Parks",
              "Underground Drainage System",
              "Avenue Plantation & Greenscaping",
              "Water Harvesting Pits",
              "Black Top Roads (40ft & 30ft)",
              "Electricity with Street Lights"
            ].map((amenity, i) => (
              <div key={i} className="flex items-start gap-4 p-6 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
                <CheckCircle className="text-accent shrink-0 mt-1" />
                <span className="text-lg font-medium">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white p-12 md:p-16 rounded-2xl shadow-xl border border-gray-100 max-w-4xl mx-auto">
            <Info className="w-16 h-16 text-accent mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Ready to Experience Rainbow Resort?</h2>
            <p className="text-xl text-gray-600 mb-10">
              Schedule a site visit today to explore available plots and experience the luxury firsthand.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact" className="bg-primary text-white px-8 py-4 rounded-sm font-bold hover:bg-primary-light transition-colors text-lg">
                Schedule Site Visit
              </Link>
              <a href="tel:+919876543210" className="bg-white border-2 border-primary text-primary px-8 py-4 rounded-sm font-bold hover:bg-gray-50 transition-colors text-lg">
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
