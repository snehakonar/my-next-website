import Image from "next/image";
import Link from "next/link"; 

export default async function AboutUsCTA() {
  let content: any = null;

  try {
    // Fetch data from your new Strapi "About Us" endpoint
    const res = await fetch(
      "https://cms.lawango.org/api/about-us?populate=background_image",
      { cache: "no-store" }
    );
    const json = await res.json();
    if (json?.data) {
      content = json.data;
    }
  } catch (error) {
    console.error("Error fetching About Us CTA from Strapi:", error);
  }

  // Safely extract variables with your default text as fallbacks
  const heading = content?.heading || "About Us";
  const headingSpan = content?.heading_span || "(for individuals / organizations)";
  const subheading = content?.subheading || "Let’s make an impact to our existence by contributing on the purpose of nurturing and conserving nature and culture.";
  const buttonText = content?.button_text || "Click Here";
  const buttonLink = content?.button_link || "/about-us";

  // Safely extract the background image URL if it exists
  const bgImageUrl = content?.background_image?.url 
    ? `https://cms.lawango.org${content.background_image.url}` 
    : "/assets/collaboration_bg.png"; // Fallback to your local image

  return (
    <section id="about-us-section" className="relative w-full aspect-auto md:aspect-[3/2] py-16 md:py-0 flex items-center justify-center overflow-hidden bg-[#faf9f6]">
      
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src={bgImageUrl} 
          alt={heading}
          fill // Keeps the image stretched to the parent section
          className="object-cover object-center" 
          priority
        />
        {/* Dark Overlay to make the text pop */}
        <div className="absolute inset-0 bg-[#faf9f6]/80"></div>
      </div>

      {/* Text & Button Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        
        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal text-[#263238] mb-3 tracking-wide text-center">
          {heading} 
          {/* Only render the span if the text exists */}
          {headingSpan && (
            <span className="block text-3xl text-[#263238] md:text-3xl lg:text-3xl mt-12 opacity-90">
              {headingSpan}
            </span>
          )}
        </h2>
        
        {/* Subheading (FIX APPLIED HERE: Added whitespace-pre-wrap) */}
        <p className="whitespace-pre-wrap text-lg md:text-2xl text-[#2e7d32] mt-8 mb-8 font-normal tracking-wide max-w-4xl">
          {subheading}
        </p>
        
        {/* CTA Button using Next.js Link */}
        {/* <Link href={buttonLink}>
          <button className="bg-[#FFB300] hover:bg-[#e6a200] text-black font-bold text-sm md:text-base uppercase tracking-[0.25em] px-10 py-3 md:py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
            {buttonText}
          </button>
        </Link>      */}

      </div>
    </section>
  );
}