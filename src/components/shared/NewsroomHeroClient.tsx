"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function NewsroomHeroClient({
  id,
  title,
  date,
  images,
}: {
  id: string | number;
  title: string;
  date: string;
  images: string[];
}) {
  const [index, setIndex] = useState(0);

  // Timer logic to slide the images every 3.5 seconds
  useEffect(() => {
    if (!images || images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [images]);

  return (
    <Link
      href={`/upcoming-events/${id}`}
      className="block mt-12 w-full aspect-[3/2] relative rounded-xl overflow-hidden group shadow-lg"
    >
      {/* Animated Image Slider */}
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
            src={images[index]}
            fill
            alt={title || "Featured Event"}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlays and Text (z-index ensures they sit ON TOP of the fading images) */}
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10"></div>
      
      <div className="absolute bottom-0 w-full h-[250px] bg-gradient-to-t from-black to-transparent flex flex-col justify-end z-20">
        <div className="px-8 pb-6 flex flex-col justify-between text-white h-[125px] md:h-[190px]">
          <div>
            <span className="uppercase text-xs font-bold text-[#FFB300]">
              Latest Update
            </span>
            <h5 className="text-[20px] md:text-[39.8px] md:line-clamp-3 line-clamp-2 mt-2 font-bold drop-shadow-md">
              {title}
            </h5>
          </div>
          <div>
            <span className="text-xs font-secondary font-medium drop-shadow-md">
              {date}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}