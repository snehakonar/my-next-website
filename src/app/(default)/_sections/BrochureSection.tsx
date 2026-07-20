import Button from "@/components/ui/custom-button";
import Image from "next/image";
import Link from "next/link"; 
import BrochureDownloadModalButton from "@/components/shared/BrochureDownloadModalButton";
import RequestQuoteModalButton from "@/components/shared/RequestQuoteModalButton";

export default async function BrochureSection() {
  let content: any = null;

  try {
    // Fetch data from Strapi Single Type
    const res = await fetch(
      "https://cms.lawango.org/api/brochure-section",
      { cache: "no-store" }
    );
    const json = await res.json();
    if (json?.data) {
      content = json.data;
    }
  } catch (error) {
    console.error("Error fetching brochure section from Strapi:", error);
  }

  // Safely extract the variables with your default text as fallbacks
  const heading = content?.heading || "Who we are?";
  const subheading = content?.subheading || "Expanding a business is hard. We develop visual identities & digital presences that engage more audience.";
  
  // FIXED: Changed from content?.description to content?.Text to match Strapi
  const description = content?.Text || "We excel at solving complex business challenges through agility and innovation. Our expertise lies in crafting compelling brand identities and effective digital strategies that captivate and engage a wider audience. By integrating innovative design with strategic digital solutions, we drive growth and enhance visibility.";
  
  const buttonUpperText = content?.button_upper_text || "Ready to get started?";
  const buttonText = content?.button_text || "Apply Now";
  const buttonLink = content?.button_link || "/#contact-us";

  return (
    // 1. OUTER WRAPPER: Stays full width so the background color touches the edges
    <section className="bg-[#FFF6DE] py-10 text-[#263238] font-normal w-full overflow-hidden">
      
      {/* 2. INNER CONTENT: w-[90%] mx-auto trick */}
      <div className="w-[90%] mx-auto md:w-container flex flex-col items-center text-center">
        
        {/* Main Heading */}
        <h2 className="text-xl md:text-[27px] lg:text-6xl font-bold mb-8 tracking-wide">
          {heading}
        </h2>

        {/* Main Body Text */}
        <div className="max-w-4xl space-y-6 text-lg md:text-xl leading-relaxed">
          {/* Subheading */}
          <h3 className="text-[17px] opacity-90 md:text-[22px] font-normal">
            {subheading}
          </h3>
          
          {/* Paragraph with automatic line break formatting */}
          <p className="text-xs font-normal  text-[#546e7a]">
            {description.split('\n').map((line: string, index: number, array: string[]) => (
              <span key={index}>
                {line}
                {index !== array.length - 1 && <br />}
              </span>
            ))}
          </p>
        </div>

        {/* "Want to know more?" Section */}
        <div className="mt-10 flex flex-col items-center gap-6">
          <p className="text-[18px] text-[#546e7a] md:text-[20px] font-normal">
             {buttonUpperText}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {/* WRAPPED THE BUTTON IN A LINK DYNAMICALLY */}
            <Link href={buttonLink}>
              <Button className="bg-[#2A3E62] hover:bg-[#1e2d48] text-white  px-4 py-3 md:px-10 text-[14px] rounded-[30px] transition-colors font-normal">
                  {buttonText}
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}