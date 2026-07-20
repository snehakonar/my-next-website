import Image from "next/image";
import SocialIconsInline from "../shared/SocialIconsInline";
import Link from "next/link";
import RequestQuoteModalButton from "../shared/RequestQuoteModalButton";
import FooterNumberBox from "./FooterNumberBox";

export default function Footer() {
  return (
    // Added w-full and overflow-hidden to keep it consistent and safe
    <footer className="py-16 max-md:mb-7 border-t border-cc-secondary w-full overflow-hidden text-[13px]">
      
      {/* EXTREMELY IMPORTANT FIX: Changed to w-[90%] mx-auto to perfectly match Hero and Brochure! */}
      <div className="w-[90%] mx-auto md:w-container">
        
        <div className="flex flex-col md:flex-row max-md:gap-10 justify-between">
          <div className="flex flex-col justify-between max-md:gap-6">
            <div>
            <Link href={"/"} className="flex items-center gap-1 group shrink-0">
            <Image
              src={"/assets/Labandhar_logo.png"}
              width={60}
              height={60}
              alt="LAWA Logo"
              className="object-contain"
            />
            <div className="flex flex-col justify-center text-[#2d7a31] leading-tight select-none font-primary">
              <span className="text-[18px] md:text-[15px] tracking-normal">
                Labandhar Annapurna
              </span>
              <span className="text-[18px] md:text-[15px] tracking-normal mt-[1px]">
                Welfare Association
              </span>
            </div>
          </Link>
              <span className="block mt-0 mb-2">
                 
                <br />
                "বিশ্বকে বাঁচাতে অরণ্য থাকুক মাথাতে"
              </span>
            </div>

            <div className="flex flex-col justify-between">
              <span className="text-[#2e7d32]">
                Enlist for WhatsApp Notification
              </span>
              <FooterNumberBox />
            </div>
          </div>

          <div className="flex max-md:flex-wrap max-md:justify-between gap-20">
            <div>
              <p className="text-[20px]">Organization</p>
              <ul className="flex flex-col gap-3 mt-4 capitalize">
                <li>
                  <Link href={"/upcoming-events"}>Upcoming Events</Link>
                </li>
                <li>
                  <Link href={"/our-works"}>Our Works</Link>
                </li>
                <li>
                  <Link href={"/about-us"}>About Us</Link>
                </li>
                <li>
                  <Link href={"/gallery"}>Gallery</Link>
                </li>
              </ul>
            </div>

            <div className="max-md:mr-8">
              <p className="text-[20px]">Help</p>
              <ul className="flex flex-col gap-3 mt-4 capitalize">
                {/* <li>
                  <RequestQuoteModalButton>
                    <p className="cursor-pointer">Request a quote</p>
                  </RequestQuoteModalButton>
                </li> */}
                
                <li>
                  <Link href={"/#contact-us"}>Contact Us</Link>
                </li>
                <li>
                  <Link href={"/#collaboration-section"}>Collaboration</Link>
                </li>
                <li>
                  <Link href={"/donation-&-refund-policy"}>Donation & Refund Policy</Link>
                </li>
                <li>
                  <Link href={"/sitemap"}>Site map</Link>
                </li>
                {/* <li>
                  <Link href={"/hire-a-developer"}>Hire a developer</Link>
                </li> */}
                {/* <li>
                  <Link href={"/help-center"}>Help center</Link>
                </li> */}
              </ul>
            </div>

            <div>
              <p className="text-[20px]">Important</p>
              <ul className="flex flex-col gap-3 mt-4 capitalize">
                <li>
                  <Link href={"/terms-of-use"}>Terms of use</Link>
                </li>
                <li>
                  <Link href={"/privacy-statement"}>Privacy statement</Link>
                </li>
                <li>
                  <Link href={"/terms-&-code-of-conduct"}>Terms & Code of Conduct</Link>
                </li>
                {/* <li>Cookie preferences</li> */}
                
              </ul>
            </div>
          </div>
        </div>

        <hr className="mt-10 border-100" />

        <div className="mt-8 flex flex-col md:flex-row justify-between max-md:items-center max-md:text-center max-md:gap-6">
          <p>
            Copyright ©{" "}
            <span className="font-secondary">{new Date().getFullYear()}</span> |
            All Rights Reserved By Labandhar Annapurna Welfare Association.<br />Developed by <a href="https://sevenverse.in/"><span className="relative inline-block text-[#9d4c15] cursor-pointer  after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-in-out after:bg-[#9d4c15]">
  SEVEN VERSE Solutions
</span></a>. {" "}
          </p>
          <SocialIconsInline />
        </div>
      </div>
    </footer>
  );
}