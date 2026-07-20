"use client";

import { useState, useEffect } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { twMerge } from "tailwind-merge";
import { Drawer } from "vaul";

export function CustomDrawer() {
  const path = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  
  // NEW: Track the hash specifically for in-page anchors
  const [currentHash, setCurrentHash] = useState("");

  // NEW: Listen to the URL so the active state updates accurately
  useEffect(() => {
    // Set the initial hash on component mount
    setCurrentHash(window.location.hash);

    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Smooth scroll logic restored
  const handleSlowScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    const target = document.getElementById(targetId);
    if (!target) return;

    setTimeout(() => {
      const targetPosition = target.getBoundingClientRect().top + window.scrollY;
      const startPosition = window.scrollY;
      const distance = targetPosition - startPosition;
      let startTime: number | null = null;
      const duration = 1500; 

      const animation = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;

        const easeInOutQuad = (t: number, b: number, c: number, d: number) => {
          t /= d / 2;
          if (t < 1) return (c / 2) * t * t + b;
          t--;
          return (-c / 2) * (t * (t - 2) - 1) + b;
        };

        const nextPosition = easeInOutQuad(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, nextPosition);

        if (timeElapsed < duration) requestAnimationFrame(animation);
      };

      requestAnimationFrame(animation);
    }, 300);
  };

  return (
    <Drawer.Root direction="right" open={isOpen} onOpenChange={setIsOpen}>
      <Drawer.Trigger asChild>
        <button className="outline-none w-6 h-4 flex flex-col justify-around md:hidden">
          <span className="w-full block h-[1px] bg-black"></span>
          <span className="w-full block h-[1px] bg-black"></span>
        </button>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40" />
        <Drawer.Content className="bg-white z-50 flex flex-col rounded-t-[10px] h-full w-[250px] mt-24 fixed bottom-0 right-0">
          <div className="p-4 bg-white flex-1 h-full">
            <div className="max-w-md mx-auto">
              <div className="flex w-full justify-end pr-3">
                <Drawer.Trigger asChild>
                  <button className="outline-none">
                    <XMarkIcon className="text-black size-5" />
                  </button>
                </Drawer.Trigger>
              </div>
              <ul
                className={twMerge(
                  "mt-4 *:rounded-lg *:overflow-hidden space-y-2"
                )}>
                <li>
                  <Link
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentHash(""); // Reset hash for standard pages
                    }}
                    className={twMerge(
                      path == "/upcoming-events"
                        ? "bg-[#2e7d32] text-white"
                        : "hover:bg-[#2e7d32] hover:text-white transition-colors duration-200",
                      " py-2 px-4 block rounded-md"
                    )}
                    href={"/upcoming-events"}>
                    Upcoming Events
                  </Link>
                </li>
                <li>
                  <Link
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentHash(""); // Reset hash for standard pages
                    }}
                    className={twMerge(
                      path == "/our-works"
                        ? "bg-[#2e7d32] text-white"
                        : "hover:bg-[#2e7d32] hover:text-white transition-colors duration-200",
                      " py-2 px-4 block rounded-md"
                    )}
                    href={"/our-works"}>
                    Our Works
                  </Link>
                </li>
                <li>
                  <Link
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentHash(""); // Reset hash for standard pages
                    }}
                    className={twMerge(
                      path == "/about-us"
                        ? "bg-[#2e7d32] text-white"
                        : "hover:bg-[#2e7d32] hover:text-white transition-colors duration-200",
                      " py-2 px-4 block rounded-md"
                    )}
                    href={"/about-us"}>
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentHash("#contact-us"); // Set hash instantly
                    }}
                  className={twMerge(
                    path === "/" && currentHash === "#contact-us"
                      ? "bg-[#2e7d32] text-white"
                      : "hover:bg-[#2e7d32] hover:text-white transition-colors duration-200",
                    " py-2 px-4 block rounded-md"
                  )}
                  href={"/#contact-us"}
                >
                  Contact Us
                </Link>
                </li>
                <li>
                  <Link
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentHash("#collaboration-section"); // Set hash instantly
                    }}
                    className={twMerge(
                      path === "/" && currentHash === "#collaboration-section"
                        ? "bg-[#2e7d32] text-white"
                        : "hover:bg-[#2e7d32] hover:text-white transition-colors duration-200",
                      " py-2 px-4 block rounded-md"
                    )}
                    href={"/#collaboration-section"}>
                    Collaboration
                  </Link>
                </li>
                <li>
                  <Link
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentHash(""); // Reset hash for standard pages
                    }}
                    className={twMerge(
                      path == "/gallery"
                        ? "bg-[#2e7d32] text-white"
                        : "hover:bg-[#2e7d32] hover:text-white transition-colors duration-200",
                      " py-2 px-4 block rounded-md"
                    )}
                    href={"/gallery"}>
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentHash(""); // Reset hash for standard pages
                    }}
                    className={twMerge(
                      path == "/terms-of-use"
                        ? "bg-[#2e7d32] text-white"
                        : "hover:bg-[#2e7d32] hover:text-white transition-colors duration-200",
                      " py-2 px-4 block rounded-md"
                    )}
                    href={"/terms-of-use"}>
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentHash(""); // Reset hash for standard pages
                    }}
                    className={twMerge(
                      path == "/privacy-statement"
                        ? "bg-[#2e7d32] text-white"
                        : "hover:bg-[#2e7d32] hover:text-white transition-colors duration-200",
                      " py-2 px-4 block rounded-md"
                    )}
                    href={"/privacy-statement"}>
                    Privacy statement
                  </Link>
                </li>
                <li>
                  <Link
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentHash(""); // Reset hash for standard pages
                    }}
                    className={twMerge(
                      path == "/donation-&-refund-policy"
                        ? "bg-[#2e7d32] text-white"
                        : "hover:bg-[#2e7d32] hover:text-white transition-colors duration-200",
                      " py-2 px-4 block rounded-md"
                    )}
                    href={"/donation-&-refund-policy"}>
                    Donation & Refund Policy
                  </Link>
                </li>
                <li>
                  <Link
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentHash(""); // Reset hash for standard pages
                    }}
                    className={twMerge(
                      path == "/terms-&-code-of-conduct"
                        ? "bg-[#2e7d32] text-white"
                        : "hover:bg-[#2e7d32] hover:text-white transition-colors duration-200",
                      " py-2 px-4 block rounded-md"
                    )}
                    href={"/terms-&-code-of-conduct"}>
                    Terms & Code of Conduct
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}