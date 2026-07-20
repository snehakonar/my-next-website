"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/utils"; // Removed getAssetUri from import

export default function NewsHeroSlider({ 
  images, 
  ctaText, 
  ctaLink, 
  eventDate 
}: { 
  images: any[], 
  ctaText?: string, 
  ctaLink?: string, 
  eventDate?: string 
}) {
  const [index, setIndex] = useState(0);
  const duration = 5;

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, duration * 1000);
    return () => clearInterval(timer);
  }, [images]);

  return (
    <div className="relative w-full h-full">
      {/* Background Image Slider with Loop Animation */}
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
            // CHANGED: Removed getAssetUri. Using the direct string URL.
            src={images[index]} 
            alt="Hero Background"
            fill
            priority
            className="object-cover"
          />
          {/* Subtle overlay to make text/CTA pop */}
          <div className="absolute inset-0 bg-black/10"></div>
        </motion.div>
      </AnimatePresence>

      {/* Date Badge: Top Left */}
      {/* {eventDate && (
        <div className="absolute top-6 left-6 z-20">
          <div className="bg-white/95 px-4 py-2 rounded-sm shadow-md border-l-4 border-[#2A3E62]">
             <p className="text-xs font-bold text-gray-800 uppercase tracking-widest">
               To be held on: {formatDate(eventDate)}
             </p>
          </div>
        </div>
      )} */}

      {/* CTA Button: Bottom Right */}
      {ctaText && (
        <div className="absolute bottom-8 right-8 z-20">
          <Link href={ctaLink || "#"}>
            <button className="bg-[#2A3E62] hover:bg-[#1e2d48] text-white px-8 py-3 rounded-sm transition-all shadow-xl font-normal text-base">
              {ctaText}
            </button>
          </Link>
        </div>
      )}

      {/* Progress Indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {images.map((_, i) => (
            <div
              key={i}
              className="relative w-10 h-[3px] bg-white/30 overflow-hidden rounded-full"
            >
              {i === index && (
                <motion.div
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: duration, ease: "linear" }}
                  className="absolute right-0 top-0 h-full bg-yellow-500"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}