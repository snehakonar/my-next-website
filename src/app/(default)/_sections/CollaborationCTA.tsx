import Image from "next/image";
import Collaborationbutton from "@/components/shared/collaborationbutton"; 
import LogoCarousel from "@/components/shared/LogoCarousel"; 

export default async function CollaborationCTA() {
  let content: any = null;

  try {
    const res = await fetch(
      "https://cms.lawango.org/api/collaboration-cta?populate[0]=background_image&populate[1]=members_logo.image",
      { cache: "no-store" }
    );
    const json = await res.json();
    if (json?.data) {
      content = json.data;
    }
  } catch (error) {
    console.error("Error fetching collaboration CTA from Strapi:", error);
  }

  // Text Fallbacks
  const heading = content?.heading || "Join Us for a purpose";
  const headingSpan = content?.heading_span || "(for individuals / organizations)";
  const subheading = content?.subheading || "Let’s make an impact to our existence by contributing on the purpose of nurturing and conserving nature and culture.";
  const buttonText = content?.button_text || "Click Here";

  // Media Fallbacks
  const bgImageUrl = content?.background_image?.url 
    ? `https://cms.lawango.org${content.background_image.url}` 
    : "/assets/collaboration_bg.png"; 

  const membersLogos = content?.members_logo || [];

  return (
    <>
      {/* Outer Section wrapping the Card */}
      <section id="collaboration-section" className="scroll-mt-24 w-full bg-white py-10 md:py-10">
        
        {/* The Card Container: aspect-[3/2] is preserved */}
        <div className="relative w-[90%] md:w-container mx-auto h-auto aspect-[3/2] md:max-h-[700px] rounded-2xl md:rounded-[2rem] overflow-hidden bg-black text-white shadow-2xl">
          
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full z-0">
            <Image
              src={bgImageUrl} 
              alt={heading}
              fill
              className="object-cover object-center" 
              priority
            />
            {/* Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-[#FFF6DE]/80"></div>
          </div>

          {/* Middle-Aligned Content - Padding reduced for mobile */}
          <div className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center p-3 sm:p-6 md:p-12 lg:p-16">
            
            {/* Heading - Scaled down to text-[22px] for mobile */}
            <h2 className="text-[22px] leading-tight sm:text-3xl md:text-5xl lg:text-6xl font-bold text-[#263238] mb-1 md:mb-4 tracking-wide drop-shadow-md">
              {heading} 
              {/* Sub-heading span - Scaled down to text-sm for mobile */}
              <span className="block text-sm sm:text-xl md:text-2xl lg:text-3xl mt-0.5 md:mt-2 opacity-90 font-normal">
                {headingSpan}
              </span>
            </h2>
            
            {/* Paragraph - Scaled down to text-[11px] for mobile */}
            <p className="text-[11px] leading-snug sm:text-sm md:text-lg lg:text-xl text-[#2e7d32] mb-3 md:mb-8 font-normal tracking-wide max-w-[95%] md:max-w-3xl drop-shadow-sm">
              {subheading}
            </p>
            
            {/* Button - Padding and text size scaled down for mobile */}
            <Collaborationbutton>
              <button className="bg-[#2A3E62] hover:bg-[#2A3E62] text-white font-bold text-[10px] sm:text-sm md:text-base uppercase tracking-[0.15em] md:tracking-[0.25em] px-5 py-2 md:px-10 md:py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                {buttonText}
              </button>
            </Collaborationbutton>       
          </div>
        </div>
      </section>

      {/* The Static Text & Dynamic Clickable Logo Carousel */}
      {membersLogos.length > 0 && (
        <section className="w-full bg-white py-12 md:py-16 border-b border-gray-100">
          <div className="w-[90%] md:w-container mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-16">
            
            <div className="shrink-0 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-sans text-gray-900 leading-tight font-normal">
                Our Collaborations:
              </h3>
            </div>
            
            <div className="w-full overflow-hidden">
              <LogoCarousel logos={membersLogos} />
            </div>

          </div>
        </section>
      )}
    </>
  );
}