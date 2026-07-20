"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/custom-button"; 

function formatDate(dateString: string) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

export default function NewsCardType1({
  id,
  title,
  description,
  dateCreated,
  images,
}: {
  id: string | number;
  title: string;
  description: string;
  dateCreated: string;
  images: string[] | string | any; // Broadened to accept old page formats without typescript errors
}) {
  
  // THE FIX: Safely convert whatever is passed into a guaranteed array!
  const safeImages = Array.isArray(images) 
    ? images 
    : typeof images === "string" 
      ? [images] 
      : ["/assets/Labandhar_logo.png"]; // Fallback if it's undefined entirely

  const [index, setIndex] = useState(0);

  // Timer logic to slide the images every 3.5 seconds
  useEffect(() => {
    if (safeImages.length <= 1) return;
    
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % safeImages.length);
    }, 3500); 
    
    return () => clearInterval(timer);
  }, [safeImages.length]);

  return (
    <section className="flex flex-col w-full h-[480px] mx-auto rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-[#FFF6DE]">
      
      {/* TOP HALF: Animated Image Slider */}
      <div className="w-full h-[240px] relative bg-gray-200 shrink-0 overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full"
          >
            <Image 
              src={safeImages[index]} 
              alt={title || "Event Image"} 
              fill 
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Small Navigation Dots (Only show if there is more than 1 image) */}
        {safeImages.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {safeImages.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/50"
                }`} 
              />
            ))}
          </div>
        )}
      </div>

      {/* BOTTOM HALF: Text Content */}
      <div className="flex-1 p-5 flex flex-col justify-start">
        <h2 className="text-[20px] md:text-[22px] font-bold text-gray-900 mb-2 leading-tight line-clamp-2">
          {title}
        </h2>
        
        <p className="text-gray-900 font-medium text-sm leading-relaxed line-clamp-3">
          {description || "No description provided."}
        </p>

        <div className="mt-auto pt-4 flex justify-between items-center opacity-80">
          <span className="text-[10px] font-bold text-gray-900 shrink-0">
            {formatDate(dateCreated)}
          </span>
          <Link href={`/upcoming-events/${id}`}>
            <Button className="bg-[#2A3E62] hover:bg-[#1e2d48] text-white px-2 py-2 rounded-sm transition-colors font-normal text-[10px]">
                Know More
            </Button>
          </Link>
        </div>
      </div>
      
    </section>
  );
}