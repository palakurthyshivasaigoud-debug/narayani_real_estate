"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, MapPin, Maximize, Compass, Heart, ArrowRight, X } from "lucide-react";
import { mockProperties, Property } from "@/data/mock-properties";
import clsx from "clsx";

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Basic filters state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  // Handle Favorite Toggle
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Format currency
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Filter properties
  const filteredProperties = properties.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "All" || p.type === selectedType;
    const matchesStatus = selectedStatus === "All" || p.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Page Header */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Discover Properties</h1>
          <p className="text-on-surface-variant text-lg">Find the perfect plot or villa for your dream lifestyle.</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-surface-container-low p-4 rounded-xl shadow-sm border border-on-surface/10 flex flex-col md:flex-row gap-4 mb-8 sticky top-24 z-30">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
            <input 
              type="text" 
              placeholder="Search by name or location..." 
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-on-surface/20 bg-transparent text-on-surface focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <button 
              className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-light transition-colors w-full md:w-auto justify-center"
              onClick={() => setIsFilterOpen(true)}
            >
              <Filter size={20} />
              Filters
            </button>
          </div>
        </div>

        {/* Property Grid */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-gray-400">No properties found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  layout
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link href={`/properties/${property.id}`} className="block group">
                    <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-on-surface/10 h-full flex flex-col relative">
                      
                      {/* Status Badge */}
                      <div className="absolute top-4 left-4 z-20 flex gap-2">
                        <span className={clsx(
                          "px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider shadow-md",
                          property.status === "Available" ? "bg-[#25D366] text-white" : 
                          property.status === "Reserved" ? "bg-accent text-primary" : "bg-red-500 text-white"
                        )}>
                          {property.status}
                        </span>
                        <span className="bg-background/90 backdrop-blur-sm text-primary px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider shadow-md">
                          {property.type}
                        </span>
                      </div>

                      {/* Favorite Button */}
                      <button 
                        onClick={(e) => toggleFavorite(property.id, e)}
                        className="absolute top-4 right-4 z-20 w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                      >
                        <Heart size={20} className={clsx("transition-colors duration-300", favorites.includes(property.id) ? "fill-red-500 text-red-500" : "text-on-surface-variant")} />
                      </button>

                      {/* Image container with hover scale */}
                      <div className="relative h-64 overflow-hidden">
                        <Image 
                          src={property.images[0]} 
                          alt={property.title} 
                          fill 
                          className="object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="text-2xl font-bold text-primary mb-1">{formatPrice(property.price)}</div>
                        <h3 className="text-lg font-bold text-on-surface mb-2 group-hover:text-accent transition-colors">{property.title}</h3>
                        <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-6">
                          <MapPin size={16} className="text-accent" />
                          <span>{property.location}</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-on-surface/10 mt-auto">
                          <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                            <Maximize size={16} className="text-on-surface-variant/70" />
                            <span>{property.area} {property.type === "Plot" ? "Sq Yd" : "Sq Ft"}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                            <Compass size={16} className="text-on-surface-variant/70" />
                            <span>{property.facing} Facing</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Filter Drawer Overlay */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
              onClick={() => setIsFilterOpen(false)}
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-surface-container-low z-50 shadow-2xl flex flex-col border-l border-on-surface/10"
            >
              <div className="flex items-center justify-between p-6 border-b border-on-surface/10">
                <h3 className="text-2xl font-bold text-primary">Filters</h3>
                <button onClick={() => setIsFilterOpen(false)} className="text-on-surface-variant hover:text-primary transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-6 flex-grow overflow-y-auto space-y-8">
                {/* Property Type */}
                <div>
                  <h4 className="font-bold text-on-surface mb-4">Property Type</h4>
                  <div className="flex flex-wrap gap-3">
                    {["All", "Plot", "Villa"].map((type) => (
                      <button 
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={clsx(
                          "px-4 py-2 rounded-lg text-sm font-medium transition-colors border",
                          selectedType === type ? "bg-primary text-background border-primary" : "bg-transparent text-on-surface-variant border-on-surface/20 hover:border-primary"
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div>
                  <h4 className="font-bold text-on-surface mb-4">Status</h4>
                  <div className="flex flex-wrap gap-3">
                    {["All", "Available", "Reserved", "Sold"].map((status) => (
                      <button 
                        key={status}
                        onClick={() => setSelectedStatus(status)}
                        className={clsx(
                          "px-4 py-2 rounded-lg text-sm font-medium transition-colors border",
                          selectedStatus === status ? "bg-primary text-background border-primary" : "bg-transparent text-on-surface-variant border-on-surface/20 hover:border-primary"
                        )}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-on-surface/10 flex gap-4">
                <button 
                  onClick={() => {
                    setSelectedType("All");
                    setSelectedStatus("All");
                    setSearchTerm("");
                  }}
                  className="px-6 py-3 border border-on-surface/20 text-on-surface-variant rounded-lg font-medium hover:bg-surface-container transition-colors w-1/3"
                >
                  Reset
                </button>
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-light transition-colors w-2/3"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
