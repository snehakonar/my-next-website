import Button from "@/components/ui/custom-button";
import NewsCardType1 from "@/components/shared/NewsCardType1";
import Link from "next/link";

export default async function NewsRoomSection() {
  let upcomingEvents = [];

  try {
    const res = await fetch(
      "https://cms.lawango.org/api/upcoming-events?populate=image&pagination[limit]=3&sort=id:desc",
      { cache: "no-store" }
    );
    const json = await res.json();
    
    if (json?.data && Array.isArray(json.data)) {
      upcomingEvents = json.data;
    }
  } catch (error) {
    console.error("Error fetching Upcoming Events:", error);
  }

  return (
    <section className="py-16 w-full overflow-hidden">
      <div className="w-[90%] md:w-container mx-auto">
        
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h3 className="text-4xl md:text-[45.8px]">Upcoming Events</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {upcomingEvents.map((event: any) => {
            
            // CHANGED: We now map ALL images into an array
            let imageUrls = ["/assets/Labandhar_logo.png"]; 

            if (event.image) {
              if (Array.isArray(event.image) && event.image.length > 0) {
                imageUrls = event.image.map((img: any) => `https://cms.lawango.org${img.url}`);
              } else if (event.image.url) {
                imageUrls = [`https://cms.lawango.org${event.image.url}`];
              }
            }

            return (
              <NewsCardType1
                key={event.documentId || event.id}
                id={event.documentId || event.id}
                title={event.title}
                description={event.description}
                dateCreated={event.eventDate || event.publishedAt || ""}
                images={imageUrls} // Pass the array here!
              />
            );
          })}
        </div>
        
        <div className="w-full text-center mt-12">
          <Link href="/upcoming-events">
            <Button variant="outlined" className="hover:bg-[#2e7d32]">
              Load more
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}