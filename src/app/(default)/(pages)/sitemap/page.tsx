import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sitemap | LAWA",
};

export default function SiteMapPage() {
  return (
    <div>
      {/* 1. Added px-6 (mobile) and md:px-4 (desktop) here so it wraps everything safely */}
      <section className="py-16 px-6 md:px-4">
        
        {/* 2. Replaced max-w-screen with w-full to prevent horizontal overflow */}
        <div className="w-full md:w-container md:mx-auto flex flex-col gap-4">
          <h1 className="text-4xl">Sitemap</h1>
          <hr />
          <h3 className="text-xl font-semibold">Site Navigation</h3>
          
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href={"/upcoming-events"}>Upcoming Events</Link>
            </li>
            <li>
              <Link href={"/about-us"}>About Us</Link>
            </li>
            <li>
              <Link href={"/our-works"}>Our Works</Link>
            </li>
            {/* <li>
                  <Link href={"/what-we-do"}>About Us</Link>
            </li> */}
            <li>
              <Link href={"/#contact-us"}>Contact Us</Link>
            </li>
            <li>
              <Link href={"/#collaboration-section"}>Collaboration</Link>
            </li>
            <li>
              <Link href={"/gallery"}>Gallery</Link>
            </li>
            <li>
              <Link href="/terms-of-use">Terms of Use</Link>
            </li>
            <li>
              <Link href="/privacy-statement">Privacy Statement</Link>
            </li>
            <li>
              <Link href="/donation-&-refund-policy">Donation & Refund Policy</Link>
            </li>
            <li>
              <Link href="/terms-&-code-of-conduct">Terms & Code of Conduct</Link>
            </li>
          
          </ul>
        </div>
      </section>
    </div>
  );
}