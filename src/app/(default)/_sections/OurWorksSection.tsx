import Button from "@/components/ui/custom-button";
import OurWorksSectioncard from "@/components/shared/OurWorksSectioncard";
import Link from "next/link";

export default async function OurWorksSection() {
  let ourWorks = [];

  try {
    // 1. Fetch exactly 3 items from the new Strapi endpoint
    const res = await fetch(
      "https://cms.lawango.org/api/our-works?populate=image&pagination[limit]=3&sort=id:desc",
      { cache: "no-store" }
    );
    const json = await res.json();
    
    if (json?.data && Array.isArray(json.data)) {
      ourWorks = json.data;
    }
  } catch (error) {
    console.error("Error fetching Our Works:", error);
  }

  return (
    <section className="py-16 w-full overflow-hidden">
      <div className="w-[90%] md:w-container mx-auto">
        
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h3 className="text-4xl md:text-[45.8px]">Our Works</h3>
          </div>
        </div>

        {/* 2. The 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {ourWorks.map((work: any) => {
            
            // Map the multiple media array for the slider
            let imageUrls = ["/assets/Labandhar_logo.png"]; 

            if (work.image) {
              if (Array.isArray(work.image) && work.image.length > 0) {
                imageUrls = work.image.map((img: any) => `https://cms.lawango.org${img.url}`);
              } else if (work.image.url) {
                imageUrls = [`https://cms.lawango.org${work.image.url}`];
              }
            }

            return (
              <OurWorksSectioncard
                key={work.documentId || work.id}
                id={work.documentId || work.id}
                title={work.title}
                description={work.description}
                dateCreated={work.workDate || work.publishedAt || ""}
                images={imageUrls} // Sending the full array of images to the card
              />
            );
          })}
        </div>
        
        {/* 3. The "Load More" button */}
        <div className="w-full text-center mt-12">
          <Link href="/our-works">
            <Button variant="outlined" className="hover:bg-[#2e7d32]">
              Load more
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}