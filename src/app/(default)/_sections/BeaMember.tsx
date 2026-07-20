import Image from "next/image";
import Link from "next/link";

export default function CollaborationCTA() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
      
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          // Replace this src with the path to your actual snake/wildlife image
          src="/assets/wildlife-bg.jpg" 
          alt="Wildlife Background"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark Overlay to make the text pop - adjust opacity (bg-black/60) if needed */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Text & Button Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        
        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal text-white mb-3 tracking-wide">
          Passionate About Wildlife?
        </h2>
        
        {/* Subheading */}
        <p className="text-lg md:text-2xl text-[#FFB300] mb-8 font-normal tracking-wide">
          Join Us as a Volunteer Today
        </p>
        
        {/* CTA Button */}
        {/* Change the href to point to your actual collaboration form page */}
        <Link href="/collaboration">
          <button className="bg-[#FFB300] hover:bg-[#e6a200] text-black font-normal text-sm md:text-base uppercase tracking-[0.25em] px-10 py-3 md:py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
            Click Here
          </button>
        </Link>

      </div>
    </section>
  );
}