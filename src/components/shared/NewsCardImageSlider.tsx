"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// 1. Add your demo images here (using the ones from your hero section)
const DEMO_IMAGES = [
  "/assets/hero-banner.jpg",
  "/assets/hire-a-dev-card-cover-1.png",
  "/assets/hire-a-dev-card-cover-2.png"
];

export default function NewsCardImageSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % DEMO_IMAGES.length);
    }, 4000); // Slides every 4 seconds
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-gray-200">
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          // Start exactly at the right edge
          initial={{ x: "100%" }} 
          // Stop exactly in the center
          animate={{ x: 0 }} 
          // Push completely off the left edge
          exit={{ x: "-100%" }} 
          // Duration of the slide (0.8s makes it smooth)
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={DEMO_IMAGES[index]}
            alt={`Demo Image ${index + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {DEMO_IMAGES.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? "w-4 bg-white" : "w-2 bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}