"use client";

import { SquaresPlusIcon, BriefcaseIcon } from "@heroicons/react/24/outline";
import {
  SquaresPlusIcon as SquarePlusIconSolid,
  BriefcaseIcon as BriefCaseIconSolid,
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { usePathname } from "next/navigation";
import RequestQuoteModalButton from "../shared/RequestQuoteModalButton";
import Image from "next/image";

export default function BottomNavigationBar() {
  const path = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 bg-white/75 backdrop-blur-2xl shadow-2xl shadow-gray-900 w-full z-20 py-2">
      <ul className="flex justify-between px-10">
        <li>
          <Link href={"/#contact-us"}>
            <Image 
              src="/assets/contact-us.png" 
              alt="contact us" 
              width={35} 
              height={35} 
              // Tailwind makes it gray/transparent when inactive, and full color when active!
              // className={path === "/#contact-us" ? "opacity-100 grayscale-0" : "opacity-50 grayscale"}
            />
          </Link>
        </li>
        <li>
          <Link href={"/#collaboration-section"}>
            <Image 
              src="/assets/deal.png" 
              alt="collaboration" 
              width={35} 
              height={35} 
              // Tailwind makes it gray/transparent when inactive, and full color when active!
              // className={path === "/#collaboration-section" ? "opacity-100 grayscale-0" : "opacity-50 grayscale"}
            />
          </Link>
        </li>
        <li>
          <RequestQuoteModalButton>
            <button className="bg-btn-gradient p-1 px-4 rounded-full text-white capitalize">
              Donate Us
            </button>
          </RequestQuoteModalButton>
        </li>
      </ul>
    </nav>
  );
}
