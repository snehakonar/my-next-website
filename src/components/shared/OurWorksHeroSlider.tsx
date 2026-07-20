"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { formatDate } from "@/lib/utils"; 

export default function OurWorksHeroSlider({ 
  images, 
  workDate 
}: { 
  images: any[], 
  workDate?: string 
}) {
  const [index, setIndex] = useState(0);
  
  // Set to 10 seconds for a slower, smoother rotation
  const SLIDE_DURATION_MS = 10000;

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [images]);

  return (
    // We keep the overflow-hidden here so everything stays cleanly inside the box
    <div className="relative w-full h-full overflow-hidden rounded-xl shadow-lg group">
      
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={images[index]} 
            alt="Project Background"
            fill
            priority
            className="object-cover"
          />
          {/* Subtle dark overlay so the white text and progress bars are easy to see */}
          <div className="absolute inset-0 bg-black/20"></div>
        </motion.div>
      </AnimatePresence>

      {/* Date Badge: Top Left */}
      {workDate && (
        <div className="absolute top-6 left-6 z-20">
          <div className="bg-white/95 px-4 py-2 rounded-sm shadow-md border-l-4 border-[#2e7d32]">
             <p className="text-xs font-bold text-gray-800 uppercase tracking-widest">
               Project Date: {formatDate(workDate)}
             </p>
          </div>
        </div>
      )}

      {/* NEW: Progress Line Indicators (Bottom Center) */}
      {images.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)} // Clicking a line jumps to that image
              className="relative w-12 h-[4px] bg-white/40 overflow-hidden rounded-full hover:bg-white/70 transition-colors cursor-pointer"
              aria-label={`Go to slide ${i + 1}`}
            >
              {i === index && (
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: SLIDE_DURATION_MS / 1000, ease: "linear" }}
                  className="absolute left-0 top-0 h-full bg-[#FFB300]" // Yellow progress fill
                />
              )}
            </button>
          ))}
        </div>
      )}
      
    </div>
  );
}