"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CustomDrawer } from "./CustomDrawer";
import RequestQuoteModalButton from "@/components/shared/RequestQuoteModalButton"; 
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

export default function Header() {
  // 1. Initial state is empty so the bar stays hidden until fetched
  const [bannerText, setBannerText] = useState("");

  useEffect(() => {
    async function fetchBannerText() {
      try {
        // Fetching from your live production CMS
        const response = await fetch("https://cms.lawango.org/api/top-banner");
        const json = await response.json();

        // 2. FIX: Strapi v5 flat structure. We access .Text directly from .data
        // Removed .attributes because it is undefined in your latest API response
        const fetchedText = json?.data?.Text;

        if (fetchedText) {
          setBannerText(fetchedText);
        }
      } catch (error) {
        console.error("Error fetching banner text from Strapi:", error);
      }
    }

    fetchBannerText();
  }, []);

  return (
    <>
      {/* 3. The bar will only render if bannerText has content ("anAJ KAC KAC ms") */}
      {bannerText && (
        <div className="bg-[#2e7d32] h-[40px] flex items-center overflow-hidden border-b border-light text-white z-50 relative w-full">
          <div className="animate-marquee-single whitespace-nowrap w-max">
            <span className="text-sm font-medium tracking-wide font-sans px-4">
              {bannerText}
            </span>
          </div>
        </div>
      )}

      {/* Main Header Container */}
      <header className="h-[52px] sticky top-0 border-b bg-white/95 backdrop-blur-1xl z-40 shadow-sm w-full">
        <div className="flex items-center justify-between w-[90%] mx-auto md:w-container h-full">
          
          <Link href={"/"} className="flex items-center gap-1 group shrink-0">
            <Image
              src={"/assets/Labandhar_logo.png"}
              width={40}
              height={40}
              alt="LAWA Logo"
              className="object-contain"
            />
            <div className="flex flex-col justify-center text-[#2d7a31] leading-tight select-none font-primary">
              <span className="text-[10px] md:text-[15px] tracking-normal">
                Labandhar Annapurna
              </span>
              <span className="text-[10px] md:text-[15px] tracking-normal mt-[1px]">
                Welfare Association
              </span>
            </div>
          </Link>
          
          <nav className="max-md:hidden ml-auto px-4 "> 
            <ul className="flex items-center gap-6 lg:gap-8 whitespace-nowrap font-medium text-gray-700 text-[16px] font-sans">
              <Link href={"/upcoming-events"} className="hover:text-[#2e7d32] transition-colors">Upcoming Events</Link>
              <Link href={"/our-works"} className="hover:text-[#2e7d32] transition-colors">Our Works</Link>
              <Link href={"/about-us"} className="hover:text-[#2e7d32] transition-colors">About Us</Link>
              <DropdownMenu>
                <DropdownMenuTrigger className="outline-none flex">
                  More <ChevronDown width={15} />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white/95 backdrop-blur-1xl">
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href={"/#contact-us"} className="hover:text-[#2e7d32] transition-colors">Contact Us</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href={"/#collaboration-section"} className="hover:text-[#2e7d32] transition-colors">Collaboration</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href={"/gallery"} className="hover:text-[#2e7d32] transition-colors">Gallery</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href={"/terms-of-use"} className="hover:text-[#2e7d32] transition-colors">Terms of use</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href={"/privacy-statement"} className="hover:text-[#2e7d32] transition-colors">Privacy statement</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href={"/donation-&-refund-policy"} className="hover:text-[#2e7d32] transition-colors">Donation & Refund Policy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href={"/terms-&-code-of-conduct"} className="hover:text-[#2e7d32] transition-colors">Terms & Code of Conduct</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </ul>
          </nav>

          <aside className="hidden md:flex items-center justify-end pl-4">
            <RequestQuoteModalButton>
              <button className="bg-btn-gradient p-2 px-6 rounded-full text-white capitalize text-sm shadow-md hover:shadow-lg transition-all">
                Donate Us
              </button>
            </RequestQuoteModalButton>
          </aside>

          <div className="ml-auto md:hidden text-[#2e7d32]">
             <CustomDrawer />
          </div>
          
        </div>
      </header>
    </>
  );
}