"use client";

import { use, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Maximize, Compass, Heart, ArrowLeft, Share2, Phone, Calendar, CheckCircle } from "lucide-react";
import { mockProperties, Property } from "@/data/mock-properties";
import clsx from "clsx";

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const [property, setProperty] = useState<Property | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    // Simulate fetching
    const found = mockProperties.find(p => p.id === unwrappedParams.id);
    if (found) setProperty(found);
  }, [unwrappedParams.id]);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 pb-20">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Breadcrumb & Navigation */}
        <div className="mb-6 flex justify-between items-center">
          <Link href="/properties" className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors font-medium">
            <ArrowLeft size={20} /> Back to Properties
          </Link>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
              <Share2 size={18} /> <span className="hidden sm:inline">Share</span>
            </button>
            <button 
              onClick={() => setIsFavorite(!isFavorite)}
              className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100"
            >
              <Heart size={18} className={clsx("transition-colors", isFavorite && "fill-red-500 text-red-500")} /> 
              <span className="hidden sm:inline">{isFavorite ? "Saved" : "Save"}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 relative">
          
          {/* Left Column: Images & Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Image Gallery */}
            <motion.div 
              layoutId={`property-image-${property.id}`}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
            >
              <div className="relative h-[400px] md:h-[500px] w-full">
                <Image 
                  src={property.images[activeImage]} 
                  alt={property.title} 
                  fill 
                  className="object-cover" 
                  priority
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className={clsx(
                    "px-4 py-1.5 rounded-sm text-sm font-bold uppercase tracking-wider shadow-md",
                    property.status === "Available" ? "bg-[#25D366] text-white" : 
                    property.status === "Reserved" ? "bg-accent text-primary" : "bg-red-500 text-white"
                  )}>
                    {property.status}
                  </span>
                  <span className="bg-white/90 backdrop-blur-sm text-primary px-4 py-1.5 rounded-sm text-sm font-bold uppercase tracking-wider shadow-md">
                    {property.type}
                  </span>
                </div>
              </div>
              
              {/* Thumbnails */}
              {property.images.length > 1 && (
                <div className="p-4 flex gap-4 overflow-x-auto">
                  {property.images.map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={clsx(
                        "relative h-20 w-32 rounded-lg overflow-hidden shrink-0 border-2 transition-all",
                        activeImage === idx ? "border-primary opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                      )}
                    >
                      <Image src={img} alt={`Thumbnail ${idx}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Description & Overview */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">{property.title}</h1>
              <div className="flex items-center gap-2 text-gray-500 mb-8">
                <MapPin size={20} className="text-accent" />
                <span className="text-lg">{property.location}</span>
                <span className="mx-2 text-gray-300">•</span>
                <Link href={`/${property.projectId}`} className="text-accent hover:underline">{property.projectName}</Link>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">Overview</h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-8">
                {property.description}
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mb-6">Specifications</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex flex-col gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <Maximize className="text-gray-400" size={24} />
                  <span className="text-sm text-gray-500 uppercase tracking-wider font-medium">Area</span>
                  <span className="text-xl font-bold text-primary">{property.area} <span className="text-sm font-normal">{property.type === "Plot" ? "Sq Yards" : "Sq Ft"}</span></span>
                </div>
                <div className="flex flex-col gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <Compass className="text-gray-400" size={24} />
                  <span className="text-sm text-gray-500 uppercase tracking-wider font-medium">Facing</span>
                  <span className="text-xl font-bold text-primary">{property.facing}</span>
                </div>
                <div className="flex flex-col gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <CheckCircle className="text-gray-400" size={24} />
                  <span className="text-sm text-gray-500 uppercase tracking-wider font-medium">Approval</span>
                  <span className="text-xl font-bold text-primary">HMDA</span>
                </div>
                <div className="flex flex-col gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <MapPin className="text-gray-400" size={24} />
                  <span className="text-sm text-gray-500 uppercase tracking-wider font-medium">Project</span>
                  <span className="text-xl font-bold text-primary truncate" title={property.projectName}>{property.projectName}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100 border-t-4 border-t-primary">
              <div className="mb-6">
                <span className="text-sm text-gray-500 uppercase tracking-wider font-medium">Price</span>
                <div className="text-4xl font-bold text-primary mt-1">{formatPrice(property.price)}</div>
                <p className="text-sm text-gray-400 mt-2">Prices may vary based on plot location and availability.</p>
              </div>

              {property.status === "Sold" ? (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-100 font-bold text-center mb-6">
                  This property has been sold.
                </div>
              ) : (
                <div className="space-y-4 mb-8">
                  <button className="w-full bg-primary text-white py-4 rounded-lg font-bold hover:bg-primary-light transition-colors shadow-md flex items-center justify-center gap-2 text-lg">
                    <Calendar size={20} /> Schedule a Visit
                  </button>
                  <a href="tel:+919876543210" className="w-full bg-white text-primary border-2 border-primary py-3.5 rounded-lg font-bold hover:bg-gray-50 transition-colors shadow-sm flex items-center justify-center gap-2 text-lg">
                    <Phone size={20} /> Contact Agent
                  </a>
                </div>
              )}

              <div className="border-t border-gray-100 pt-6">
                <h4 className="font-bold text-gray-800 mb-4">Request Information</h4>
                <form className="space-y-4">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent bg-gray-50" />
                  <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent bg-gray-50" />
                  <textarea placeholder="I'm interested in this property..." rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent bg-gray-50 resize-none"></textarea>
                  <button type="button" onClick={(e) => e.preventDefault()} className="text-accent font-bold hover:text-accent-dark transition-colors">Submit Request &rarr;</button>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
