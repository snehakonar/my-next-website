"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; 

export default function LogoCarousel({ logos }: { logos: any[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300; 
      if (direction === "left") {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  if (!logos || logos.length === 0) return null;

  return (
    <div className="relative flex-1 flex items-center w-full">
      
      {/* Left Arrow */}
      <button 
        onClick={() => scroll("left")} 
        className="absolute left-0 z-10 p-2 bg-white hover:bg-gray-100 rounded-full shadow-md border border-gray-100 transition-transform hover:scale-105 hidden md:flex"
      >
        <ChevronLeft className="w-5 h-5 text-gray-700" />
      </button>

      {/* Scrolling Container */}
      <div 
        ref={scrollRef} 
        className="flex items-center gap-10 overflow-x-auto snap-x scroll-smooth w-full px-4 md:px-12 py-4" 
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} 
      >
        <style dangerouslySetInnerHTML={{__html: `
          ::-webkit-scrollbar { display: none; } 
        `}} />
        
        {logos.map((item: any, index: number) => {
          // Safely extract the image URL from the component structure
          const url = item.image?.url ? `https://cms.lawango.org${item.image.url}` : "";
          if (!url) return null;
          
          // Fallback to "#" if no link is provided in the CMS
          const destinationUrl = item.link || "#";

          return (
            // The anchor tag makes the logo clickable
            <a 
              key={item.id || index} 
              href={destinationUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="shrink-0 snap-center relative h-16 w-32 md:h-20 md:w-40 opacity-80 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300 block cursor-pointer"
            >
              <Image 
                src={url} 
                alt={item.image?.alternativeText || "Partner Logo"} 
                fill 
                className="object-contain" 
              />
            </a>
          );
        })}
      </div>

      {/* Right Arrow */}
      <button 
        onClick={() => scroll("right")} 
        className="absolute right-0 z-10 p-2 bg-white hover:bg-gray-100 rounded-full shadow-md border border-gray-100 transition-transform hover:scale-105 hidden md:flex"
      >
        <ChevronRight className="w-5 h-5 text-gray-700" />
      </button>

    </div>
  );
}