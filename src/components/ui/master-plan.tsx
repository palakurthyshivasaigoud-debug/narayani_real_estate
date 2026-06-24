"use client";

import { useState } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize, Compass, Info, X } from "lucide-react";
import { mockPlots, Plot } from "@/data/mock-plots";
import clsx from "clsx";

export function MasterPlan() {
  const [selectedPlot, setSelectedPlot] = useState<Plot | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStatusColor = (status: string, opacity: number = 0.5) => {
    switch (status) {
      case "Available": return `rgba(37, 211, 102, ${opacity})`; // Green
      case "Reserved": return `rgba(212, 175, 55, ${opacity})`; // Gold
      case "Sold": return `rgba(239, 68, 68, ${opacity})`; // Red
      default: return `rgba(100, 100, 100, ${opacity})`;
    }
  };

  return (
    <div className="relative w-full h-[70vh] min-h-[500px] bg-gray-100 rounded-2xl overflow-hidden shadow-inner border border-gray-200">
      
      {/* Zoom Pan Pinch Wrapper */}
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        centerOnInit={true}
        wheel={{ step: 0.1 }}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            {/* Controls Overlay */}
            <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-md border border-gray-100">
              <button className="w-10 h-10 flex items-center justify-center font-bold text-xl text-primary hover:bg-gray-100 rounded" onClick={() => zoomIn()}>+</button>
              <button className="w-10 h-10 flex items-center justify-center font-bold text-xl text-primary hover:bg-gray-100 rounded" onClick={() => zoomOut()}>-</button>
              <button className="w-10 h-10 flex items-center justify-center text-primary hover:bg-gray-100 rounded" onClick={() => resetTransform()}>
                <Maximize size={18} />
              </button>
            </div>

            {/* Legend Overlay */}
            <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-md border border-gray-100 flex flex-col gap-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500 mb-1">Status Legend</h4>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: getStatusColor("Available", 0.7) }}></div>
                <span className="text-sm font-medium text-gray-700">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: getStatusColor("Reserved", 0.7) }}></div>
                <span className="text-sm font-medium text-gray-700">Reserved</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: getStatusColor("Sold", 0.7) }}></div>
                <span className="text-sm font-medium text-gray-700">Sold</span>
              </div>
            </div>

            {/* Map Area */}
            <TransformComponent wrapperClass="w-full h-full" contentClass="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing">
              <div className="relative w-[1000px] h-[1000px] bg-white shadow-xl">
                
                {/* Background Map Placeholder - usually an image of the layout */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524813686514-a57563d77965?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20"></div>
                
                {/* Roads / Grid placeholders just to make the mock look better */}
                <div className="absolute top-[200px] left-0 w-full h-[50px] bg-gray-300"></div>
                <div className="absolute top-[450px] left-0 w-full h-[50px] bg-gray-300"></div>
                <div className="absolute top-0 left-[200px] w-[50px] h-full bg-gray-300"></div>
                <div className="absolute top-0 left-[450px] w-[50px] h-full bg-gray-300"></div>

                {/* SVG Overlay for Interactive Plots */}
                <svg viewBox="0 0 1000 1000" className="absolute inset-0 w-full h-full z-10 drop-shadow-sm">
                  {mockPlots.map(plot => {
                    const isSelected = selectedPlot?.id === plot.id;
                    return (
                      <polygon
                        key={plot.id}
                        points={plot.points}
                        fill={getStatusColor(plot.status, isSelected ? 0.8 : 0.5)}
                        stroke={isSelected ? "#071A35" : "white"}
                        strokeWidth={isSelected ? "4" : "2"}
                        className={clsx(
                          "transition-all duration-300 cursor-pointer outline-none",
                          plot.status !== "Sold" && "hover:opacity-80"
                        )}
                        onClick={() => setSelectedPlot(plot)}
                      >
                        <title>{`Plot ${plot.plotNumber} - ${plot.status}`}</title>
                      </polygon>
                    );
                  })}
                </svg>

                {/* Text Labels inside Plots */}
                {mockPlots.map(plot => {
                  // Calculate rough center for label by averaging points
                  const points = plot.points.split(" ").map(p => p.split(",").map(Number));
                  const cx = points.reduce((acc, p) => acc + p[0], 0) / points.length;
                  const cy = points.reduce((acc, p) => acc + p[1], 0) / points.length;

                  return (
                    <div 
                      key={`label-${plot.id}`}
                      className="absolute z-10 -translate-x-1/2 -translate-y-1/2 text-primary font-bold text-sm bg-white/70 px-2 py-0.5 rounded pointer-events-none shadow-sm"
                      style={{ left: cx, top: cy }}
                    >
                      {plot.plotNumber}
                    </div>
                  );
                })}

              </div>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>

      {/* Plot Details Modal / Drawer */}
      <AnimatePresence>
        {selectedPlot && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-4 right-4 z-30 bg-white rounded-xl shadow-2xl border border-gray-100 p-6 w-[320px] max-w-[calc(100%-2rem)]"
          >
            <button 
              className="absolute top-4 right-4 text-gray-400 hover:text-primary transition-colors"
              onClick={() => setSelectedPlot(null)}
            >
              <X size={20} />
            </button>
            
            <div className="flex items-center gap-3 mb-4">
              <div className={clsx(
                "w-3 h-3 rounded-full",
                selectedPlot.status === "Available" ? "bg-[#25D366]" : 
                selectedPlot.status === "Reserved" ? "bg-accent" : "bg-red-500"
              )}></div>
              <h3 className="text-2xl font-bold text-primary">Plot {selectedPlot.plotNumber}</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 uppercase font-medium flex items-center gap-1"><Maximize size={12}/> Area</span>
                <span className="font-bold text-gray-800">{selectedPlot.area} Sq Yd</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 uppercase font-medium flex items-center gap-1"><Compass size={12}/> Facing</span>
                <span className="font-bold text-gray-800">{selectedPlot.facing}</span>
              </div>
              <div className="flex flex-col col-span-2">
                <span className="text-xs text-gray-500 uppercase font-medium flex items-center gap-1"><Info size={12}/> Price</span>
                <span className="text-2xl font-bold text-primary">{formatPrice(selectedPlot.price)}</span>
              </div>
            </div>

            {selectedPlot.status === "Available" ? (
              <button className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-light transition-colors shadow-md text-sm">
                Enquire About This Plot
              </button>
            ) : (
              <button disabled className="w-full bg-gray-100 text-gray-400 py-3 rounded-lg font-bold text-sm cursor-not-allowed">
                {selectedPlot.status}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
