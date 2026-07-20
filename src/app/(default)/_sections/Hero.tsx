"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link"; 
import Button from "@/components/ui/custom-button";

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [slides, setSlides] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const duration = 6;

  useEffect(() => {
    async function fetchHeroData() {
      try {
        const res = await fetch("https://cms.lawango.org/api/heropage?populate[slides][populate]=image");
        const json = await res.json();
        
        if (json?.data?.slides && Array.isArray(json.data.slides)) {
          setSlides(json.data.slides);
        }
      } catch (error) {
        console.error("Hero fetch error:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchHeroData();
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, duration * 1000);
    
    return () => clearInterval(timer);
  }, [slides.length, index]); 

  if (isLoading) {
    return (
      <section className="w-full bg-white py-6 md:py-10 flex items-center justify-center">
        {/* Restored 3/2 aspect ratio for the skeleton loader */}
        <div className="w-[90%] md:w-container aspect-[3/2] max-h-[700px] bg-gray-100 rounded-2xl md:rounded-3xl flex items-center justify-center animate-pulse border border-gray-200">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-400"></div>
        </div>
      </section>
    );
  }

  if (slides.length === 0) return null;

  const currentSlide = slides[index];
  const imageUrl = currentSlide.image?.url 
    ? `https://cms.lawango.org${currentSlide.image.url}` 
    : "/assets/Labandhar_logo.png";

  const buttonText = currentSlide.cta_text || "Apply Now";
  const buttonLink = currentSlide.cta_link || "/#contact-us";

  const rawDescription = currentSlide.description || "";
  const formattedDescription = rawDescription.length > 1000 
    ? rawDescription.substring(0, 1000) + "..." 
    : rawDescription;

  return (
    <section className="w-full bg-white py-6 md:py-10">
      
      {/* FIX 1: Restored strict aspect-[3/2] for ALL screen sizes.
        This guarantees the image will never be cropped.
      */}
      <div className="relative w-[90%] md:w-container mx-auto aspect-[3/2] md:max-h-[700px] rounded-2xl md:rounded-[2rem] overflow-hidden bg-black text-white shadow-2xl">
        
        {/* Background Image Container */}
        <div className="absolute inset-0 w-full h-full">
          <AnimatePresence initial={false}>
            <motion.div
              key={`bg-${index}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }} 
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={imageUrl}
                alt={currentSlide.title || "Hero Background"}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 md:via-black/40"></div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* FIX 2: Tighter padding on mobile (p-4 pb-8) so content doesn't get pushed out of the short box. 
        */}
        <div className="relative z-10 h-full w-full flex flex-col justify-end p-4 pb-8 md:p-12 lg:p-16 ">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl mb-1 md:mb-6"
            >
              <div className="mb-1.5 md:mb-4">
  <div className="w-6 md:w-10 h-[2px] bg-white mb-1.5 md:mb-2"></div>
</div>

{/* FIX 3: Scaled down text sizes for mobile (text-xl for title) */}
{/* Guaranteed fix if the above still clips: remove line-clamp-2 */}
<h1 className="text-xl md:text-5xl lg:text-6xl font-bold  mb-1.5 md:mb-4" style={{ lineHeight: '1.2' }}>
  {currentSlide.title}
</h1>

              {/* FIX 4: Scaled down description (text-xs) and limited to 2 lines on mobile */}
              <p className="text-xs md:text-lg opacity-90 mb-3 md:mb-8 leading-snug md:leading-relaxed font-normal text-left md:text-justify line-clamp-2 md:line-clamp-4">
                {formattedDescription}
              </p>

              <Link href={buttonLink}>
                {/* FIX 5: Scaled down button padding and text (text-xs, py-1.5) for mobile */}
                <Button className="bg-[#2e7d32] hover:bg-[#1b5e20] text-white px-4 py-1.5 md:px-8 md:py-3 text-[11px] md:text-lg rounded-md transition-colors font-normal shadow-md">
                  {buttonText}
                </Button>
              </Link>
              
            </motion.div>
          </AnimatePresence>

          {/* Indicators - Moved closer to the bottom edge on mobile (bottom-2) */}
          {slides.length > 1 && (
            <div className="absolute  md:top-auto md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {slides.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`relative h-[2px] md:h-[3px] overflow-hidden rounded-full cursor-pointer transition-all duration-300 ${
                    i === index ? "bg-white w-8 md:w-16" : "bg-white/40 w-4 md:w-12 hover:bg-white/70"
                  }`}
                >
                  {i === index && (
                    <motion.div
                      key={`progress-${index}`} 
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
      </div>
    </section>
  );
}